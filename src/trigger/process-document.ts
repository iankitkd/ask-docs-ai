import { task } from "@trigger.dev/sdk";

import { processDocument } from "@/lib/documents/process";

interface ProcessDocumentPayload {
  docId: string;
  filePath: string;
  signedUrl: string;
}

export const processDocumentTask = task({
  id: "process-document",

  run: async ({ docId, filePath, signedUrl }: ProcessDocumentPayload) => {
    await processDocument(docId, signedUrl);

    return {
      success: true,
    };
  },
});
