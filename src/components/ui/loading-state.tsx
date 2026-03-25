type LoadingStateProps = {
  title: string;
  description?: string;
};

export function LoadingState({ title, description }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[28px] border border-[var(--color-border-subtle)] bg-white/3 px-6 py-12 text-center">
      <div className="mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-accent)]/20 border-t-[var(--color-accent)]" />
      <p className="mb-2 text-lg font-medium text-white">{title}</p>
      {description ? (
        <p className="max-w-md text-sm leading-6 text-[var(--color-text-secondary)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
