import { loadPdf } from "@/lib/documents/pdfLoad";
import { splitDocuments } from "@/lib/documents/chunk";
import { supabaseWorker } from "@/lib/supabase/worker";
import { SUPABASE_TABLE_NAME } from "@/lib/constants";
import { storeDocumentEmbeddings } from "@/lib/documents/vectorStore";

export async function processDocument(docId: string, signedUrl: string) {
  const supabase = supabaseWorker;

  try {
    // Download PDF from Supabase
    const response = await fetch(signedUrl);

    if (!response.ok) {
      throw new Error("Failed to download PDF");
    }

    const blob = await response.blob();

    // Load PDF
    const docs = await loadPdf(blob);

    // Split into chunks
    const chunks = await splitDocuments(docs);

    // Add metadata
    const enrichedChunks = chunks.map((chunk, index) => ({
      ...chunk,
      metadata: {
        ...chunk.metadata,
        documentId: docId,
        chunkIndex: index,
      },
    }));

    // Store embeddings
    await storeDocumentEmbeddings({
      supabase,
      chunks: enrichedChunks,
    });

    // Update status
    await supabase
      .from(SUPABASE_TABLE_NAME)
      .update({ status: "ready" })
      .eq("id", docId);

    return {
      success: true,
    };
  } catch (error) {
    await supabase
      .from(SUPABASE_TABLE_NAME)
      .update({ status: "failed" })
      .eq("id", docId);

    throw error;
  }
}
