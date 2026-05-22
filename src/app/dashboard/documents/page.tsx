import PageHeader from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAllDocuments } from "@/lib/db";
import { DocumentRecord } from "@/lib/types";
import { formatBytes, formatDate } from "@/lib/utils";
import { FileText } from "lucide-react";
import Link from "next/link";

export default async function page() {
  const documents: DocumentRecord[] = await getAllDocuments();

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Library" title="Your uploaded PDFs" />

      <div className="space-y-3">
        {documents.length === 0 && (
          <Card>
            <CardContent className="flex min-h-75 flex-col items-center justify-center text-center">
              <div className="flex size-16 items-center justify-center rounded-3xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                <FileText className="size-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">No documents yet</h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                Upload your first PDF to start asking questions, generating
                summaries, and seeing source citations.
              </p>
              <Button asChild className="mt-6">
                <Link href="/dashboard/upload">Upload a PDF</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {documents.map((document) => (
          <Card key={document.id}>
            <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-200">
                  <FileText className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold md:text-base">
                    {document.name}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Uploaded {formatDate(document.uploaded_at)} •{" "}
                    {formatBytes(document.size)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button asChild variant="secondary">
                  <Link href={`/dashboard/chat/${document.id}`}>View</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
