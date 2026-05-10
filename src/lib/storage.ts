import { createClient } from "@/lib/supabase/server";

type UploadFileParams = {
  bucket: string;
  path: string;
  file: File | Blob;
  contentType?: string;
  upsert?: boolean;
};

export async function uploadFile({
  bucket,
  path,
  file,
  contentType,
  upsert = false,
}: UploadFileParams) {
  const supabase = await createClient();

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      contentType,
      upsert,
    });

  return { data, error };
}

export async function deleteFile(bucket: string, paths: string[]) {
  const supabase = await createClient();

  const { error } = await supabase.storage.from(bucket).remove(paths);

  if (error) {
    throw new Error(error.message);
  }
}

export async function getPublicUrl(bucket: string, path: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, 60 * 60); // 1 hour

  if (error) {
    throw new Error(error.message);
  }

  return data.signedUrl;
}
