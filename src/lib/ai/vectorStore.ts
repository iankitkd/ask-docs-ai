import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { Document } from "@langchain/core/documents";
import { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

import { embeddings } from "@/lib/ai/hf";

const supabase = createClient();

export const vectorStore = new SupabaseVectorStore(embeddings, {
  client: supabase,
  tableName: "document_chunks",
  queryName: "match_document_chunks",
});

interface Props {
  supabase: SupabaseClient;
  chunks: Document[];
}

export async function storeDocumentEmbeddings({ supabase, chunks }: Props) {
  const contents = chunks.map((chunk) => chunk.pageContent);

  const vectors = await embeddings.embedDocuments(contents);

  const rows = chunks.map((chunk, index) => ({
    content: chunk.pageContent,
    embedding: vectors[index],
    metadata: chunk.metadata,
    document_id: chunk.metadata.documentId,
  }));

  const { error } = await supabase.from("document_chunks").insert(rows);

  if (error) {
    throw error;
  }

  // await vectorStore.addDocuments(documents, { ids: ["1", "2", "3", "4"] });

  //   return SupabaseVectorStore.fromDocuments(chunks, embeddings, {
  //     client: supabase,
  //     tableName: "document_chunks",
  //     queryName: "match_document_chunks",
  //   });
}
