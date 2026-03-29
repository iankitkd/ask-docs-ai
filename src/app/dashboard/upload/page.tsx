import PageHeader from "@/components/shared/page-header";
import UploadDropzone from "@/components/upload/upload-dropzone";

export default function page() {
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Upload" title="Bring a PDF into your workspace" />
      <UploadDropzone />
    </div>
  );
}
