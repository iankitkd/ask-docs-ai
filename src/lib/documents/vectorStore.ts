import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { Document } from "@langchain/core/documents";
import { SupabaseClient } from "@supabase/supabase-js";

import { embeddings } from "@/lib/ai/hf";

interface StoreDocumentEmbeddingsParams {
  supabase: SupabaseClient;
  chunks: Document[];
}

export async function storeDocumentEmbeddings({
  supabase,
  chunks,
}: StoreDocumentEmbeddingsParams) {
  //   const vectorStore = new SupabaseVectorStore(embeddings, {
  //   client: supabase,
  //   tableName: "documents",
  //   queryName: "match_documents",
  // });

  // await vectorStore.addDocuments(documents, { ids: ["1", "2", "3", "4"] });
  return SupabaseVectorStore.fromDocuments(chunks, embeddings, {
    client: supabase,
    tableName: "document_chunks",
    queryName: "match_document_chunks",
  });
}
