import { vectorStore } from "@/lib/ai/vectorStore";

export async function retrieveDocumentContext(
  query: string,
  documentId: string,
) {
  const retriever = vectorStore.asRetriever({
    k: 6,

    filter: {
      documentId,
    },
  });

  return retriever.invoke(query);
}
