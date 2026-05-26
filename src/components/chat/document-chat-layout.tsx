"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { DocumentStatus } from "@/components/chat/document-status";
import { PdfViewer } from "@/components/chat/pdf-viewer";
import { ChatPanel } from "@/components/chat/chat-panel";

interface Props {
  document: {
    id: string;
    name: string;
    status: string;
    page_count: number | null;
  };
  pdfUrl: string;
}

export function DocumentChatLayout({ document, pdfUrl }: Props) {
  const [mobileView, setMobileView] = useState<"pdf" | "chat">("pdf");

  const canChat = document.status === "ready";

  return (
    <div className="h-full max-h-[calc(100vh-140px)] overflow-hidden bg-background">
      {/* Mobile Top Bar */}
      <div className="border-b md:hidden">
        <div className="flex items-center justify-between p-3">
          <div className="min-w-0">
            <h1 className="truncate font-medium">{document.name}</h1>
            {/* <DocumentStatus status={document.status} /> */}
          </div>

          <div className="flex gap-2">
            <Button
              variant={mobileView === "pdf" ? "default" : "outline"}
              size="sm"
              onClick={() => setMobileView("pdf")}
            >
              PDF
            </Button>

            <Button
              variant={mobileView === "chat" ? "default" : "outline"}
              size="sm"
              onClick={() => setMobileView("chat")}
            >
              Chat
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden h-full md:grid md:grid-cols-2">
        <div className="overflow-hidden border-r">
          <PdfViewer pdfUrl={pdfUrl} />
        </div>

        <div className="overflow-hidden">
          <ChatPanel
            documentId={document.id}
            disabled={!canChat}
            status={document.status}
          />
        </div>
      </div>

      {/* Mobile */}
      <div className="h-[calc(100%-65px)] md:hidden">
        {mobileView === "pdf" ? (
          <PdfViewer pdfUrl={pdfUrl} />
        ) : (
          <ChatPanel
            documentId={document.id}
            disabled={!canChat}
            status={document.status}
          />
        )}
      </div>
    </div>
  );
}
