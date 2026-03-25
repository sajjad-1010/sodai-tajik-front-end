import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  accessStatePresentation,
  booksCatalog,
  catalogFilters,
} from "@/features/books/mock-data";

const libraryBooks = booksCatalog.filter((book) =>
  ["purchased", "payment_pending", "access_expired"].includes(book.accessState),
);

const browseBooks = booksCatalog.filter(
  (book) => !["purchased", "payment_pending", "access_expired"].includes(book.accessState),
);

export default function CatalogPage() {
  return (
    <SiteShell>
      <div className="space-y-8">
        <section className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            eyebrow="Catalog"
            title="Browse audiobooks across discovery and ownership states."
            description="The catalog keeps search, filtering, pricing, and access status visible without turning the grid into noise."
          />
          <div className="rounded-full border border-[var(--color-border-subtle)] px-4 py-2 text-sm text-[var(--color-text-secondary)]">
            Sort: <span className="text-white">Most popular</span>
          </div>
        </section>

        <div className="flex flex-wrap gap-2">
          {catalogFilters.map((filter, index) => (
            <button
              key={filter.id}
              type="button"
              className={[
                "rounded-full border px-4 py-2 text-sm transition",
                index === 0
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[#120d06]"
                  : "border-[var(--color-border-subtle)] bg-white/3 text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]/30 hover:text-white",
              ].join(" ")}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <CatalogSection
          eyebrow="Your Library"
          title="Purchased, pending, and recovery states stay visible."
          books={libraryBooks}
          showAccessFirst
        />

        <CatalogSection
          eyebrow="Browse All"
          title="Ready to discover your next listen."
          books={browseBooks}
          showAccessFirst={false}
        />

        <div className="sticky bottom-4 z-20">
          <Card className="px-4 py-4 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-end rounded-2xl px-3 py-3 text-xs font-semibold text-white/70"
                  style={{ backgroundColor: libraryBooks[0].coverAccent }}
                >
                  TPoM
                </div>
                <div>
                  <p className="font-medium text-white">{libraryBooks[0].title}</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {libraryBooks[0].author}
                  </p>
                </div>
              </div>
              <div className="flex-1">
                <div className="mb-2 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                  <span>1:22:14</span>
                  <span>Continue listening</span>
                  <span>3:36:00</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/8">
                  <div className="h-1.5 w-[38%] rounded-full bg-[var(--color-accent)]" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  -15s
                </Button>
                <Button size="sm">Pause</Button>
                <Button variant="ghost" size="sm">
                  +15s
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </SiteShell>
  );
}

function CatalogSection({
  eyebrow,
  title,
  books,
  showAccessFirst,
}: {
  eyebrow: string;
  title: string;
  books: typeof booksCatalog;
  showAccessFirst: boolean;
}) {
  return (
    <section className="space-y-5">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {books.map((book) => {
          const access = accessStatePresentation[book.accessState];

          return (
            <Link key={book.id} href={`/books/${book.slug}`}>
              <Card className="h-full overflow-hidden p-0 transition duration-200 hover:-translate-y-1 hover:border-[var(--color-accent)]/30">
                <div
                  className="aspect-[3/4] px-5 py-5"
                  style={{ backgroundColor: book.coverAccent }}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <Badge tone={access.badgeTone}>{access.badgeLabel}</Badge>
                      <Badge>{book.language.toUpperCase()}</Badge>
                    </div>
                    <div>
                      <p className="max-w-[11rem] text-2xl font-semibold tracking-[-0.05em] text-white">
                        {book.title}
                      </p>
                      <p className="mt-2 text-sm text-white/70">{book.author}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 px-4 py-4">
                  <div>
                    <p className="line-clamp-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                      {book.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-medium text-[var(--color-accent)]">
                        {book.price}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {book.duration} · {book.rating.toFixed(1)} rating
                      </p>
                    </div>
                    {showAccessFirst && access.playerEnabled ? (
                      <Button size="sm">Play</Button>
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-subtle)] bg-white/4 text-xs font-medium text-white">
                        {access.playerEnabled ? "Play" : "Open"}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-3">
                    <Badge tone={access.badgeTone}>{access.badgeLabel}</Badge>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {showAccessFirst ? access.helperText : access.ctaLabel}
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
