import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

import type { Document } from "@langchain/core/documents";

export async function splitDocuments(docs: Document[]) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });

  return splitter.splitDocuments(docs);
}
