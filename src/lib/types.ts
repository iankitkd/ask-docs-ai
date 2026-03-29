export type DocumentRecord = {
  id: string;
  name: string;
  ownerId: string;
  uploadedAt: string;
  status: "ready" | "processing";
  size: number;
  pageCount: number;
};
