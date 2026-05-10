export type DocumentRecord = {
  id: string;
  name: string;
  owner_id: string;
  path: string;
  uploaded_at: string;
  status: "uploaded" | "ready" | "processing" | "failed";
  size: number;
  page_count: number;
};
