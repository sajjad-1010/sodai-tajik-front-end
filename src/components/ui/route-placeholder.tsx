type RoutePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function RoutePlaceholder({
  eyebrow,
  title,
  description,
}: RoutePlaceholderProps) {
  return (
    <section className="surface rounded-[28px] px-6 py-10 sm:px-8">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
        {eyebrow}
      </p>
      <h1 className="mb-4 text-3xl font-semibold tracking-[-0.04em] text-white">
        {title}
      </h1>
      <p className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)]">
        {description}
      </p>
    </section>
  );
}
