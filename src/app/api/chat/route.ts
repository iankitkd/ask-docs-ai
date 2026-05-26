import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

import { model } from "@/lib/ai/llm";
import { SYSTEM_PROMPT } from "@/lib/ai/prompt";
import { retrieveDocumentContext } from "@/lib/ai/retrieval";
import { extractTextContent } from "@/lib/ai/extract-content";

export const runtime = "nodejs";

type ChatType = {
  documentId: string;
  messages: {
    role: "user" | "assistant";
    content: string;
  }[];
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { documentId, messages }: ChatType = body;

    const latestMessage = messages[messages.length - 1];

    if (!latestMessage) {
      return NextResponse.json(
        { error: "No message provided" },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify ownership
    const { data: document } = await supabase
      .from("documents")
      .select("*")
      .eq("id", documentId)
      .eq("owner_id", user.id)
      .single();

    if (!document) {
      return NextResponse.json(
        { error: "Document not found" },
        { status: 404 },
      );
    }

    if (document.status !== "ready") {
      return NextResponse.json(
        { error: "Document not ready" },
        { status: 400 },
      );
    }

    // Retrieve context
    const retrievedDocs = await retrieveDocumentContext(
      latestMessage.content,
      documentId,
    );

    const context = retrievedDocs
      .map((doc, index) => {
        const page = doc.metadata?.pageNumber ?? "Unknown";

        return `
[Chunk ${index + 1}]
Page: ${page}

${doc.pageContent}
`;
      })
      .join("\n\n");

    // Build messages
    const formattedMessages = [
      {
        role: "system" as const,
        content: `
${SYSTEM_PROMPT}

Context:
${context}
`,
      },
      ...messages,
    ];

    // LangChain stream
    const stream = await model.stream(formattedMessages);

    const encoder = new TextEncoder();

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = extractTextContent(chunk.content);
            if (!text) continue;
            controller.enqueue(encoder.encode(text));
          }

          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
