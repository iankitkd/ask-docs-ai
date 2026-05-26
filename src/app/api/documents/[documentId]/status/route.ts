import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { SUPABASE_TABLE_NAME } from "@/lib/constants";

interface RouteContext {
  params: Promise<{
    documentId: string;
  }>;
}

export async function GET(_req: Request, { params }: RouteContext) {
  const { documentId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from(SUPABASE_TABLE_NAME)
    .select("id,status")
    .eq("id", documentId)
    .eq("owner_id", user.id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }

  return NextResponse.json({ status: data.status });
}
