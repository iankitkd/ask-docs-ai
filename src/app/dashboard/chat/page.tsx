import Link from "next/link";
import { MessageSquareText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/components/shared/page-header";

export default function page() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Chat"
        title="Choose a document to start"
      />
      <Card>
        <CardContent className="flex min-h-90 flex-col items-center justify-center text-center">
          <div className="flex size-16 items-center justify-center rounded-3xl bg-background text-foreground">
            <MessageSquareText className="size-6" />
          </div>
          <h2 className="mt-6 text-2xl font-semibold">No document selected</h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
            Open one of your PDFs from the library, or upload a new file and head
            straight into a chat session.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild>
              <Link href="/dashboard/documents">Browse documents</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/dashboard/upload">Upload a PDF</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
