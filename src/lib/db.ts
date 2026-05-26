import { SUPABASE_TABLE_NAME } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";
import { DocumentRecord } from "@/lib/types";

type InsertDocument = Omit<
  DocumentRecord,
  "uploaded_at" | "size" | "page_count"
>;

export async function insertDocument(values: InsertDocument) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from(SUPABASE_TABLE_NAME)
    .insert(values)
    .select()
    .single();

  return { data, error };
}

export async function updateDocument(
  values: Partial<DocumentRecord>,
  column: string,
  value: string,
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from(SUPABASE_TABLE_NAME)
    .update(values)
    .eq(column, value)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function deleteDocument(column: string, value: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from(SUPABASE_TABLE_NAME)
    .delete()
    .eq(column, value);

  if (error) {
    throw new Error(error.message);
  }

  return true;
}

export async function getAllDocuments() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: "Unauthorized",
      data: [],
    };
  }

  const { data, error } = await supabase.from(SUPABASE_TABLE_NAME).select("*").eq("owner_id", user.id);

  if (error || !data) {
    return {
      error: "Documents not found",
      data: [],
    };
  }

  return {
    error: null,
    data,
  };
}

export async function getDocumentById(docId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: "Unauthorized",
      data: null,
    };
  }

  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .eq("id", docId)
    .eq("owner_id", user.id)
    .single();

  if (error || !data) {
    return {
      error: "Document not found",
      data: null,
    };
  }

  return {
    error: null,
    data,
  };
}
