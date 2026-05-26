# AskDocs AI

AskDocs AI is a PDF question-answering app. Upload a document, then chat with the PDF using retrieval-augmented generation.

## Features

- PDF upload with authenticated Supabase users
- Background document processing with Trigger.dev
- PDF text extraction, page-aware chunking and metadata enrichment
- Vector embeddings with Hugging Face Inference
- Supabase-backed vector search over document chunks
- Streaming AI chat responses powered by a Groq OpenAI-compatible endpoint
- Document status polling for uploaded, processing, ready, and failed states
- Responsive document chat layout with PDF viewer and chat panel
- Dark/light theme support with shadcn-style UI components

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS 4, shadcn-style components, Radix UI
- **Auth and Database:** Supabase Auth, Postgres, Storage
- **Background Jobs:** Trigger.dev
- **AI Orchestration:** LangChain
- **LLM:** Groq
- **Embeddings:** Hugging Face Inference, `BAAI/bge-base-en-v1.5`
- **PDF:** `unpdf`, `react-pdf`
- **Validation and Forms:** Zod, React Hook Form

## How It Works

1. A user uploads a PDF from the dashboard.
2. The PDF is stored in the Supabase `documents` storage bucket.
3. A `documents` database row is created with status `uploaded`.
4. Trigger.dev starts the `process-document` background task.
5. The worker updates the document to `processing`, extracts PDF text, splits it into chunks, embeds each chunk, and stores rows in `document_chunks`.
6. When processing succeeds, the document status becomes `ready`.
7. Chat requests retrieve relevant chunks from Supabase vector search and stream an answer from the LLM.

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- Supabase project
- Trigger.dev account/project
- Groq API key
- Hugging Face API key

### Clone the Repository

```bash
git clone https://github.com/iankitkd/ask-docs-ai.git
cd ask-docs-ai
```

### Installation

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Fill in the required values:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_BASE_URL=http://localhost:3000

HUGGINGFACEHUB_API_KEY=
GROQ_API_KEY=

TRIGGER_SECRET_KEY=
```

### Run the App

```bash
npm run dev
```

Open `http://localhost:3000`.

### Run Trigger.dev Locally

In a separate terminal, run the Trigger.dev dev process for the background worker:

```bash
npx trigger.dev@latest dev
```

## Supabase Setup

Create a storage bucket named:

```text
documents
```

The app expects these database tables:

### `documents`

Stores uploaded PDF records and processing status.

```sql
create table documents (
  id uuid primary key,
  name text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  path text not null,
  uploaded_at timestamptz not null default now(),
  status text not null check (status in ('uploaded', 'processing', 'ready', 'failed')),
  size bigint,
  page_count integer
);
```

### `document_chunks`

Stores extracted text chunks, metadata, and embeddings.

```sql
create extension if not exists vector;

create table document_chunks (
  id bigserial primary key,
  document_id uuid not null references documents(id) on delete cascade,
  content text not null,
  metadata jsonb not null default '{}',
  embedding vector(768) not null
);
```

The embedding dimension is `768` for `BAAI/bge-base-en-v1.5`.

### Vector Search Function

LangChain uses the `match_document_chunks` RPC for similarity search.

```sql
create or replace function match_document_chunks(
  query_embedding vector(768),
  match_count int default 6,
  filter jsonb default '{}'
)
returns table (
  id bigint,
  content text,
  metadata jsonb,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    document_chunks.id,
    document_chunks.content,
    document_chunks.metadata,
    1 - (document_chunks.embedding <=> query_embedding) as similarity
  from document_chunks
  where document_chunks.metadata @> filter
  order by document_chunks.embedding <=> query_embedding
  limit match_count;
end;
$$;
```
