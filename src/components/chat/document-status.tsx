import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Props {
  status: string;
  isPolling?: boolean;
  error?: string | null;
}

const statusConfig = {
  ready: {
    label: "Ready",
    title: "Document is ready",
    description: "Ask questions about this PDF.",
    badgeVariant: "default",
    className: "border-emerald-200 bg-emerald-50 text-emerald-950",
  },
  processing: {
    label: "Processing",
    title: "Document is processing",
    description: "Chat will unlock automatically when indexing finishes.",
    badgeVariant: "secondary",
    className: "border-blue-200 bg-blue-50 text-blue-950",
  },
  failed: {
    label: "Failed",
    title: "Processing failed",
    description: "Upload the document again or try a different PDF.",
    badgeVariant: "destructive",
    className: "border-destructive/30 bg-destructive/10 text-destructive",
  },
  uploaded: {
    label: "Uploaded",
    title: "Upload complete",
    description: "Processing should begin shortly.",
    badgeVariant: "outline",
    className: "border-border bg-muted/50 text-foreground",
  },
} as const;

export function DocumentStatus({ status, isPolling, error }: Props) {
  const config =
    statusConfig[status as keyof typeof statusConfig] ?? statusConfig.uploaded;

  return (
    <div className={cn("rounded-lg border p-3 text-sm", config.className)}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium">{config.title}</p>
          <p className="mt-0.5 text-xs opacity-80">
            {error ?? config.description}
          </p>
        </div>

        <Badge variant={config.badgeVariant}>
          {isPolling ? "Checking..." : config.label}
        </Badge>
      </div>
    </div>
  );
}
