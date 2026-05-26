"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DocumentStatus } from "@/components/chat/document-status";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  documentId: string;
  disabled: boolean;
  status: string;
}

export function ChatPanel({ documentId, disabled, status }: Props) {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [documentStatus, setDocumentStatus] = useState(status);
  const [isPollingStatus, setIsPollingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatDisabled =
    documentStatus !== "ready" || (disabled && status === "ready");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    setDocumentStatus(status);
  }, [status, documentId]);

  useEffect(() => {
    if (documentStatus === "ready" || documentStatus === "failed") {
      setIsPollingStatus(false);
      return;
    }

    const controller = new AbortController();

    async function pollStatus() {
      setIsPollingStatus(true);

      try {
        const response = await fetch(`/api/documents/${documentId}/status`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to check document status.");
        }

        const data: { status?: string } = await response.json();

        if (data.status) {
          setDocumentStatus(data.status);
          setStatusError(null);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          setStatusError("Unable to check status. Retrying...");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsPollingStatus(false);
        }
      }
    }

    pollStatus();
    const intervalId = window.setInterval(pollStatus, 3000);

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, [documentId, documentStatus]);

  async function handleSend() {
    if (!input.trim() || loading || chatDisabled) return;

    const content = input.trim();

    const userMessage: Message = {
      role: "user",
      content,
    };

    const assistantMessage: Message = {
      role: "assistant",
      content: "",
    };

    const updatedMessages = [...messages, userMessage, assistantMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          documentId,
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Unable to get a response.");
      }

      const reader = response.body.getReader();

      const decoder = new TextDecoder();

      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        assistantText += chunk;

        setMessages((prev) => {
          const cloned = [...prev];

          cloned[cloned.length - 1] = {
            role: "assistant",
            content: assistantText,
          };

          return cloned;
        });
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => {
        const cloned = [...prev];

        cloned[cloned.length - 1] = {
          role: "assistant",
          content: "Sorry, I couldn't get a response. Please try again.",
        };

        return cloned;
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Header */}
      <div className="shrink-0 border-b px-4 py-1">
        <h2 className="font-semibold">Document Chat</h2>
      </div>

      <div className="shrink-0 px-4 pt-2">
        <DocumentStatus
          status={documentStatus}
          isPolling={isPollingStatus}
          error={statusError}
        />
      </div>

      {/* Messages */}
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={cn(
              "max-w-[75%] rounded-xl p-3 text-sm leading-relaxed wrap-break-word",
              message.role === "user"
                ? "ml-auto bg-primary text-primary-foreground"
                : "bg-muted",
            )}
          >
            {message.role === "assistant" && !message.content && loading ? (
              <LoadingIndicator />
            ) : (
              <MarkdownText content={message.content} />
            )}
          </div>
        ))}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 border-t p-4">
        <div className="flex gap-2">
          <Input
            placeholder={chatDisabled ? "Chat unavailable" : "Ask something..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={chatDisabled || loading}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
          />

          <Button onClick={handleSend} disabled={chatDisabled || loading}>
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}

function LoadingIndicator() {
  return (
    <div
      className="flex items-center gap-1 py-1"
      aria-label="Assistant is typing"
    >
      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
    </div>
  );
}

function MarkdownText({ content }: { content: string }) {
  return (
    <div className="whitespace-pre-wrap">
      {content.split("\n").map((line, index, lines) => (
        <span key={index}>
          {renderInlineMarkdown(line)}
          {index < lines.length - 1 ? "\n" : null}
        </span>
      ))}
    </div>
  );
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const boldPattern = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = boldPattern.exec(text))) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    nodes.push(<strong key={match.index}>{match[1]}</strong>);
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}
