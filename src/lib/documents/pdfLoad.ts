import { extractText } from "unpdf";
import { Document } from "@langchain/core/documents";

export async function loadPdf(blob: Blob) {
  const arrayBuffer = await blob.arrayBuffer();

  const uint8Array = new Uint8Array(arrayBuffer);

  const result = await extractText(uint8Array);

  return [
    new Document({
      pageContent: result.text[0],
      metadata: {},
    }),
  ];
}

// import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

// export async function loadPdf(blob: Blob) {
//   const arrayBuffer = await blob.arrayBuffer();
//   const loader = new PDFLoader(new Blob([arrayBuffer]));
//   const docs = await loader.load();
//   return docs;
// }
