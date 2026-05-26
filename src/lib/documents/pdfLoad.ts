import { extractText } from "unpdf";
import { Document } from "@langchain/core/documents";

export async function loadPdf(blob: Blob) {
  const arrayBuffer = await blob.arrayBuffer();

  const uint8Array = new Uint8Array(arrayBuffer);

  const result = await extractText(uint8Array);

  return result.text.map(
    (pageContent, index) =>
      new Document({
        pageContent,
        metadata: {
          pageNumber: index + 1,
          loc: {
            pageNumber: index + 1,
          },
        },
      }),
  );
}

// import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

// export async function loadPdf(blob: Blob) {
//   const arrayBuffer = await blob.arrayBuffer();
//   const loader = new PDFLoader(new Blob([arrayBuffer]));
//   const docs = await loader.load();
//   return docs;
// }
