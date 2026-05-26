import { Badge } from "@/components/ui/badge";

interface Props {
  status: string;
}

export function DocumentStatus({ status }: Props) {
  if (status === "ready") {
    return <Badge variant="default">Ready</Badge>;
  }

  if (status === "processing") {
    return <Badge variant="secondary">Processing</Badge>;
  }

  if (status === "failed") {
    return <Badge variant="destructive">Failed</Badge>;
  }

  return <Badge variant="outline">Uploaded</Badge>;
}
