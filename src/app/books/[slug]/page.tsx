import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  accessStatePresentation,
  getBookByAccessState,
  getBookBySlug,
  supportedAccessStates,
} from "@/features/books/mock-data";
import type { Book, BookAccessState } from "@/types";

type BookDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BookDetailPage({
  params,
}: BookDetailPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const accessExamples = supportedAccessStates
    .map((state) => {
      const exampleBook = getBookByAccessState(state);

      if (!exampleBook) {
        return null;
      }

      return {
        state,
        book: exampleBook,
      };
    })
    .filter(Boolean) as Array<{ state: BookAccessState; book: Book }>;

  return (
    <SiteShell>
      <div className="space-y-8">
        <section className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <Card className="overflow-hidden p-0">
            <div
              className="flex min-h-[420px] flex-col justify-between px-8 py-8"
              style={{ backgroundColor: book.coverAccent }}
            >
              <div className="flex items-start justify-between gap-4">
                <Badge tone={accessStatePresentation[book.accessState].badgeTone}>
                  {accessStatePresentation[book.accessState].badgeLabel}
                </Badge>
                <Badge tone="accent">{book.releaseLabel}</Badge>
              </div>
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-white/55">
                  {book.language}
                </p>
                <h1 className="max-w-sm text-4xl font-semibold tracking-[-0.05em] text-white">
                  {book.title}
                </h1>
                <p className="max-w-md text-base leading-7 text-white/75">
                  {book.shortDescription}
                </p>
              </div>
              <div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <DetailStat label="Duration" value={book.duration} />
                <DetailStat label="Narrator" value={book.narrator} />
                <DetailStat
                  label="Rating"
                  value={`${book.rating.toFixed(1)} · ${book.reviewCount} reviews`}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Book Detail"
              title={book.title}
              description={book.description}
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <MetaBlock label="Author" value={book.author} />
              <MetaBlock label="Narrator" value={book.narrator} />
              <MetaBlock label="Category" value={formatCategory(book.category)} />
              <MetaBlock label="Language" value={book.language.toUpperCase()} />
            </div>

            <div className="mt-6 rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--color-accent)]">
                    {book.price}
                  </p>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-[var(--color-text-secondary)]">
                    {accessStatePresentation[book.accessState].helperText}
                  </p>
                </div>
                <Badge tone={accessStatePresentation[book.accessState].badgeTone}>
                  {accessStatePresentation[book.accessState].badgeLabel}
                </Badge>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button>{accessStatePresentation[book.accessState].ctaLabel}</Button>
                {book.accessState !== "payment_pending" ? (
                  <Button variant="secondary">Preview 3 min free</Button>
                ) : (
                  <Button variant="secondary" disabled>
                    Access unlocks automatically
                  </Button>
                )}
              </div>

              {book.accessState === "purchased" ? (
                <div className="mt-5 rounded-[20px] border border-[#1f5232] bg-[#101d13] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">Continue listening</p>
                      <p className="text-sm text-[#9fd4ae]">
                        Resume from chapter 4 with full player access.
                      </p>
                    </div>
                    <Button size="sm">Open Player</Button>
                  </div>
                </div>
              ) : null}

              {book.accessState === "payment_pending" ? (
                <div className="mt-5 rounded-[20px] border border-[#5a3d12] bg-[#261b0d] p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-accent)]/20 border-t-[var(--color-accent)]" />
                    <div>
                      <p className="font-medium text-[#f0b24b]">
                        Confirming your payment...
                      </p>
                      <p className="mt-1 text-sm leading-6 text-[#d7b378]">
                        Payment was received. Access stays locked until backend
                        verification completes.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {book.accessState === "access_expired" ? (
                <div className="mt-5 rounded-[20px] border border-[#5b2420] bg-[#1b0e0d] p-4">
                  <p className="font-medium text-[#ef7d73]">Access issue detected</p>
                  <p className="mt-1 text-sm leading-6 text-[#d8aea9]">
                    We never show raw storage or signed-URL errors. The frontend
                    should retry silently first and only surface this recovery state
                    after retry exhaustion.
                  </p>
                </div>
              ) : null}
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.26em] text-[var(--color-text-muted)]">
                Reviews & Tags
              </p>
              <div className="flex flex-wrap gap-2">
                {book.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <div className="mt-5 grid gap-4">
                {book.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-[24px] border border-[var(--color-border-subtle)] px-5 py-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-white">{review.authorName}</p>
                      <Badge tone="accent">{review.rating}/5</Badge>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                      {review.quote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <section className="space-y-5">
          <SectionHeading
            eyebrow="Access States"
            title="All 5 access states are explicitly modeled in the detail UI."
            description="This gallery locks the UX requirement in place so state transitions are product behavior, not edge-case styling."
          />
          <div className="grid gap-4 xl:grid-cols-2">
            {accessExamples.map(({ state, book: example }) => (
              <StateScenarioCard key={state} book={example} state={state} />
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-white/55">{label}</p>
      <p className="mt-1 text-base font-medium text-white">{value}</p>
    </div>
  );
}

function MetaBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-[var(--color-border-subtle)] bg-white/3 px-4 py-4">
      <p className="text-sm text-[var(--color-text-muted)]">{label}</p>
      <p className="mt-2 font-medium text-white">{value}</p>
    </div>
  );
}

function StateScenarioCard({
  book,
  state,
}: {
  book: Book;
  state: BookAccessState;
}) {
  const presentation = accessStatePresentation[state];

  return (
    <Card className="p-5">
      <div className="flex items-start gap-4">
        <div
          className="flex h-28 w-24 flex-none items-end rounded-[22px] px-4 py-4 text-sm font-semibold text-white/70"
          style={{ backgroundColor: book.coverAccent }}
        >
          {book.title.split(" ").slice(0, 2).join(" ")}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={presentation.badgeTone}>{presentation.badgeLabel}</Badge>
            <Badge>{state}</Badge>
          </div>
          <p className="mt-3 text-lg font-medium text-white">{book.title}</p>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            {book.author} · {book.duration}
          </p>
          <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">
            {presentation.helperText}
          </p>

          {state === "purchased" ? (
            <div className="mt-4 rounded-[18px] border border-[#1f5232] bg-[#101d13] p-3 text-sm text-[#9fd4ae]">
              Player access enabled with resume controls and progress state.
            </div>
          ) : null}

          {state === "payment_pending" ? (
            <div className="mt-4 rounded-[18px] border border-[#5a3d12] bg-[#261b0d] p-3 text-sm text-[#d7b378]">
              Verifying payment with backend before showing any access-confirmed UI.
            </div>
          ) : null}

          {state === "access_expired" ? (
            <div className="mt-4 rounded-[18px] border border-[#5b2420] bg-[#1b0e0d] p-3 text-sm text-[#d8aea9]">
              Silent retry happens before exposing this recovery state to the user.
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-3">
            <Button size="sm">{presentation.ctaLabel}</Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={state === "payment_pending"}
            >
              Preview
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function formatCategory(category: Book["category"]) {
  return category.replace("_", " ");
}
