import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
        {eyebrow}
      </p>
      <h1 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
        {title}
      </h1>
      {description ? (
        <div className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)]">
          {description}
        </div>
      ) : null}
    </div>
  );
}
