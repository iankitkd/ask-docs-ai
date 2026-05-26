import { notFound } from "next/navigation";

// import { createClient } from "@/lib/supabase/server";
import { getDocumentById } from "@/lib/db";

import { DocumentChatLayout } from "@/components/chat/document-chat-layout";
import { getPublicUrl } from "@/lib/storage";
import { SUPABASE_BUCKET_NAME } from "@/lib/constants";

interface PageProps {
  params: Promise<{
    docId: string;
  }>;
}

export default async function ChatPage({ params }: PageProps) {
  const { docId } = await params;

  // const supabase = await createClient();

  // const {
  //   data: { user },
  // } = await supabase.auth.getUser();

  // if (!user) {
  //   redirect("/login");
  // }

  const { data: document, error } = await getDocumentById(docId);

  if (error || !document) {
    notFound();
  }

  const publicUrl = await getPublicUrl(SUPABASE_BUCKET_NAME, document.path);

  return <DocumentChatLayout document={document} pdfUrl={publicUrl} />;
}
