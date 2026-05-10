import { randomUUID } from "node:crypto";

import { createClient } from "@/lib/supabase/server";
import { getPublicUrl, uploadFile } from "@/lib/storage";
import { insertDocument } from "@/lib/db";
import { tasks } from "@trigger.dev/sdk";
import { SUPABASE_BUCKET_NAME } from "@/lib/constants";

export async function POST(request: Request) {
  const supabase = await createClient();
  const user = await supabase.auth.getUser();

  if (!user.data.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const fileEntry = formData.get("file");

  if (!(fileEntry instanceof File)) {
    return Response.json(
      { error: "A file upload is required." },
      { status: 400 },
    );
  }

  if (fileEntry.type !== "application/pdf") {
    return Response.json(
      { error: "Only PDF uploads are supported." },
      { status: 400 },
    );
  }

  const docId = randomUUID();
  const filePath = `pdfs/${docId}.pdf`;

  // upload the file to Supabase Storage
  const { error: uploadError } = await uploadFile({
    bucket: SUPABASE_BUCKET_NAME,
    path: filePath,
    file: fileEntry,
    contentType: fileEntry.type,
    upsert: false,
  });

  if (uploadError) {
    return Response.json({ error: uploadError.message }, { status: 500 });
  }

  // insert a record for the uploaded document in the database
  const { error: insertError } = await insertDocument({
    id: docId,
    name: fileEntry.name,
    owner_id: user.data.user.id,
    path: filePath,
    status: "uploaded",
  });

  if (insertError) {
    await supabase.storage.from(SUPABASE_BUCKET_NAME).remove([filePath]);
    return Response.json({ error: insertError.message }, { status: 500 });
  }

  const signedUrl = await getPublicUrl(SUPABASE_BUCKET_NAME, filePath);

  // trigger background processing task
  await tasks.trigger("process-document", {
    docId,
    filePath,
    signedUrl,
  });

  return Response.json({
    docId,
    filePath,
    status: "uploaded",
  });
}
