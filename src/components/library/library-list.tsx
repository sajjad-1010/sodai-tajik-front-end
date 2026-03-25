import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { LibraryItem } from "@/types";

type LibraryListProps = {
  items: LibraryItem[];
  title?: string;
  description?: string;
};

export function LibraryList({
  items,
  title = "Your library",
  description,
}: LibraryListProps) {
  return (
    <Card className="p-6">
      <div className="mb-5">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
          Library
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-text-secondary)]">
            {description}
          </p>
        ) : null}
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-[24px] border border-[var(--color-border-subtle)] px-4 py-4"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-medium text-white">{item.title}</p>
                  <Badge tone={mapLibraryTone(item.status)}>
                    {item.status.replace("_", " ")}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  {item.author} · {item.timeLeft}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {item.lastPlayedLabel}
                </p>
              </div>
              <div className="w-full max-w-xs">
                <div className="mb-2 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                  <span>Progress</span>
                  <span>{item.progressPercent}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/8">
                  <div
                    className="h-1.5 rounded-full bg-[var(--color-accent)]"
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function mapLibraryTone(status: LibraryItem["status"]) {
  if (status === "completed") {
    return "success";
  }

  if (status === "in_progress") {
    return "accent";
  }

  return "neutral";
}
