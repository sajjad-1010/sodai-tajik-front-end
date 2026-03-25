import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="rounded-[28px] border border-dashed border-[var(--color-border-subtle)] bg-white/2 px-6 py-12 text-center">
      <p className="mb-2 text-lg font-medium text-white">{title}</p>
      <p className="mx-auto mb-5 max-w-md text-sm leading-6 text-[var(--color-text-secondary)]">
        {description}
      </p>
      {action}
    </div>
  );
}
