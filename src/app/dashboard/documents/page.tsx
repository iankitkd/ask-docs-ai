import PageHeader from "@/components/shared/page-header";

export default function page() {
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Library" title="Your uploaded PDFs" />
      {/* <DocumentsList /> */}
    </div>
  );
}
