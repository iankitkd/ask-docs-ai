"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface Props {
  pdfUrl: string;
}

export function PdfViewer({ pdfUrl }: Props) {
  const [numPages, setNumPages] = useState(0);
  const [pageWidth, setPageWidth] = useState(600);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateWidth() {
      if (!containerRef.current) return;

      // leave some padding
      const width = containerRef.current.clientWidth - 32;

      // prevent huge scaling
      setPageWidth(Math.min(width, 900));
    }

    updateWidth();

    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <div className="h-full overflow-y-auto bg-muted/20">
      <div
        ref={containerRef}
        className="flex flex-col items-center gap-4 p-2 md:p-4"
      >
        <Document
          file={pdfUrl}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          onLoadError={(error) => console.error(error)}
          loading={
            <div className="text-sm text-muted-foreground">Loading PDF...</div>
          }
        >
          {Array.from({ length: numPages }, (_, index) => (
            <Page
              key={index}
              pageNumber={index + 1}
              width={pageWidth}
              renderTextLayer
              renderAnnotationLayer
              className="overflow-hidden rounded-lg border bg-white shadow"
            />
          ))}
        </Document>
      </div>
    </div>
  );
}
