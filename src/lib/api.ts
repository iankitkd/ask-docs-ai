import { DocumentRecord } from "@/lib/types";

type UploadResult = {
  document: DocumentRecord;
};

export async function uploadPdf(file: File): Promise<UploadResult> {
  return null;
}
