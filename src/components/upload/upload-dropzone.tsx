"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DEFAULT_UPLOAD_LIMIT_MB } from "@/lib/constants";
import { formatBytes } from "@/lib/utils";
import { FileUp, LoaderCircle, UploadCloud } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  MouseEvent,
  useCallback,
  useRef,
  useState,
  useTransition,
} from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { set } from "zod/v4";

const maxSizeBytes = DEFAULT_UPLOAD_LIMIT_MB * 1024 * 1024;

export default function UploadDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [isPending, startTransition] = useTransition();

  function validateFile(file: File) {
    if (file.type !== "application/pdf") {
      toast.error("Invalid file type", {
        description: "Only PDF files are supported in this upload flow.",
      });
      return false;
    }

    if (file.size > maxSizeBytes) {
      toast.error("File too large", {
        description: `Please keep uploads below ${DEFAULT_UPLOAD_LIMIT_MB} MB.`,
      });
      return false;
    }

    return true;
  }

  function handleFile(file: File) {
    if (!validateFile(file)) return;
    setSelectedFile(file);
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    console.log(acceptedFiles, "files");

    if (acceptedFiles.length === 0) return;

    handleFile(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 2,
    accept: {
      "application/pdf": [".pdf"],
    },
  });

  function simulateProgress() {
    setProgress(8);
    const steps = [22, 39, 57, 76, 91];
    steps.forEach((value, index) => {
      window.setTimeout(() => setProgress(value), 180 * (index + 1));
    });
  }

  function handleUpload(e: MouseEvent) {
    e.stopPropagation();

    if (!selectedFile) return;

    startTransition(async () => {
      try {
        simulateProgress();

        const formData = new FormData();
        formData.append("file", selectedFile);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        setProgress(100);

        if (!res.ok || data.error || !data.docId) {
          throw new Error(data.error || "Upload failed");
        }

        toast.success("Upload complete", {
          description: `${selectedFile.name} is ready for chat.`,
        });

        router.push(`/chat/${data.docId}`);
      } catch (error) {
        setProgress(0);
        setSelectedFile(null);
        toast.error("Upload failed", {
          description:
            error instanceof Error ? error.message : "Please try again.",
        });
      }
    });
  }

  return (
    <div className="max-w-3xl">
      <Card className="overflow-hidden rounded-[2rem]">
        <CardContent>
          <div
            {...getRootProps()}
            className={`flex flex-col items-center justify-center min-h-80 cursor-pointer rounded-[2rem] border-2 border-dashed px-2 md:px-6 text-center`}
          >
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              {...getInputProps()}
            />

            {!isDragActive && selectedFile ? (
              <div className="w-full mt-5 space-y-4 rounded-3xl border p-2 md:p-4 bg-secondary">
                <div className="w-full flex flex-col md:flex-row items-start gap-4">
                  <div className="w-full flex items-center gap-2 md:gap-4">
                    <div className="flex size-8 md:size-11 items-center justify-center rounded-xl md:rounded-2xl bg-foreground text-background">
                      <FileUp className="size-4 md:size-5" />
                    </div>
                    <div className="min-w-0 text-left flex-1">
                      <p className="truncate text-sm font-semibold">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatBytes(selectedFile.size)}
                      </p>
                    </div>
                  </div>
                  <div>
                    <Button
                      onClick={(e) => handleUpload(e)}
                      disabled={isPending}
                      className={`py-5 ${isPending ? "cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      {isPending ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : null}
                      {isPending ? "Uploading..." : "Upload and chat"}
                    </Button>
                  </div>
                </div>

                <Progress value={progress} id="progress-upload" />
              </div>
            ) : (
              <>
                <div className="flex size-16 items-center justify-center rounded-3xl bg-foreground text-background">
                  <UploadCloud className="size-7" />
                </div>
                <p className="mt-6 text-xl font-semibold">
                  Drop your PDF here or click to browse
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground bg-muted">
                    PDF only
                  </span>
                  <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground bg-muted">
                    Max Size {DEFAULT_UPLOAD_LIMIT_MB} MB
                  </span>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
