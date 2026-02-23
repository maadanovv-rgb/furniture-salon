export default function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
        {subtitle ? <p className="mt-2 text-zinc-600 max-w-2xl">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
