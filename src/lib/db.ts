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

export async function deleteDocument(
  column: string,
  value: string,
) {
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

  const { data, error } = await supabase
    .from(SUPABASE_TABLE_NAME)
    .select("*");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}