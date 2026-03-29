export default function PageHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">
        {eyebrow}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h1>
    </div>
  );
}
