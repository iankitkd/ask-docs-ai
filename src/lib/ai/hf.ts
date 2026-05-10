import { config } from "@/lib/config";
import { HuggingFaceInferenceEmbeddings } from "@langchain/community/embeddings/hf";

export const embeddings = new HuggingFaceInferenceEmbeddings({
  apiKey: config.HUGGINGFACEHUB_API_KEY,
  model: "BAAI/bge-base-en-v1.5",
});

// "sentence-transformers/all-MiniLM-L6-v2"
