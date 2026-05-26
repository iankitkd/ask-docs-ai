"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  documentId: string;
  disabled: boolean;
  status: string;
}

export function ChatPanel({ documentId, disabled, status }: Props) {
  const [input, setInput] = useState("");

  async function handleSend() {
    if (!input.trim()) return;

    // TODO:
    // connect API route
  }

  return (
    <div className="flex min-h-full flex-col">
      {/* Header */}
      <div className="border-b p-4">
        <h2 className="font-semibold">Document Chat</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto p-4">
        {disabled ? (
          <div className="rounded-xl border bg-muted/50 p-4 text-sm">
            {status === "processing" && "Document is still processing."}

            {status === "uploaded" &&
              "Document upload completed. Processing pending."}

            {status === "failed" && "Document processing failed."}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">
            Ask questions about this document.
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t p-4">
        <div className="flex gap-2">
          <Input
            placeholder={disabled ? "Chat unavailable" : "Ask something..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled}
          />

          <Button onClick={handleSend} disabled={disabled}>
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
