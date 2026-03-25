import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredBooks } from "@/features/books/mock-data";

const categoryCards = [
  {
    name: "Self-help",
    count: "248 books",
    accent: "#1a2a1a",
    glyph: "SH",
  },
  {
    name: "Philosophy",
    count: "183 books",
    accent: "#1e2a3a",
    glyph: "PH",
  },
  {
    name: "Fiction",
    count: "312 books",
    accent: "#2a1a1a",
    glyph: "FC",
  },
  {
    name: "History",
    count: "156 books",
    accent: "#2a1a2a",
    glyph: "HS",
  },
] as const;

const howItWorks = [
  {
    step: "01",
    title: "Browse with confidence",
    description:
      "Search by title, author, language, or category and preview books before committing.",
  },
  {
    step: "02",
    title: "Buy once",
    description:
      "Secure checkout with a clear payment-verification flow before access is unlocked.",
  },
  {
    step: "03",
    title: "Keep listening",
    description:
      "Resume on any device with a player built around signed-URL refresh and recovery states.",
  },
] as const;

const landingStats = [
  { value: "1,240+", label: "Audiobooks" },
  { value: "3", label: "Languages" },
  { value: "12k+", label: "Listeners" },
] as const;

export default function Home() {
  return (
    <SiteShell>
      <div className="space-y-10">
        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-5">
              <Badge tone="accent" className="gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                1,240+ audiobooks across 3 languages
              </Badge>
              <SectionHeading
                eyebrow="Premium Listening"
                title="Listen to the best stories with a calmer, premium audiobook experience."
                description="sodai tajik is built for discovery, trust, and focused listening across English, Persian, and Russian from day one."
              />
              <div className="flex flex-wrap gap-3">
                <Link href="/catalog">
                  <Button size="lg">Browse Catalog</Button>
                </Link>
                <Link href="/books/the-psychology-of-money">
                  <Button variant="secondary" size="lg">
                    Preview a Book
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid gap-4 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-3">
              {landingStats.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-semibold tracking-[-0.04em] text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {featuredBooks.map((book, index) => (
                <Card
                  key={book.id}
                  className={[
                    "overflow-hidden border-white/6 p-0 transition duration-200 hover:-translate-y-1 hover:border-[var(--color-accent)]/30",
                    index === 1 ? "translate-y-6" : "",
                    index === 3 ? "-translate-y-5" : "",
                  ].join(" ")}
                >
                  <div
                    className="aspect-[3/4] px-4 py-5"
                    style={{ backgroundColor: book.coverAccent }}
                  >
                    <div className="flex h-full flex-col justify-between">
                      <Badge tone="accent" className="w-fit">
                        {book.releaseLabel}
                      </Badge>
                      <div>
                        <p className="max-w-[10rem] text-xl font-semibold tracking-[-0.05em] text-white">
                          {book.title}
                        </p>
                        <p className="mt-2 text-sm text-white/70">
                          {book.author}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-white">{book.price}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {book.duration}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent)] text-[#120d06]">
                      Play
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <div className="absolute end-0 top-3 rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#120d06] shadow-[0_10px_30px_rgba(245,166,35,0.2)]">
              New release
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-6">
            <SectionHeading
              eyebrow="Featured Books"
              title="Start with proven favorites."
              description="A discovery strip with strong covers, clear pricing, and immediate playback intent."
            />
            <div className="mt-6 grid gap-4">
              {featuredBooks.map((book) => (
                <Link key={book.id} href={`/books/${book.slug}`}>
                  <div className="flex items-center gap-4 rounded-[24px] border border-[var(--color-border-subtle)] px-4 py-4 transition hover:border-[var(--color-accent)]/40 hover:bg-white/3">
                    <div
                      className="flex h-20 w-16 flex-none items-end rounded-2xl px-3 py-3 text-xs font-semibold text-white/70"
                      style={{ backgroundColor: book.coverAccent }}
                    >
                      {book.title.split(" ").slice(0, 2).join(" ")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="truncate font-medium text-white">
                            {book.title}
                          </p>
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            {book.author}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-[var(--color-accent)]">
                          {book.price}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
                        <span>{book.duration}</span>
                        <span>{book.rating.toFixed(1)} rating</span>
                        <span>{book.reviewCount} reviews</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <SectionHeading
              eyebrow="Categories"
              title="Find your next listen faster."
              description="Categories stay clear, sparse, and scannable so discovery never feels cluttered."
            />
            <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
              {categoryCards.map((category) => (
                <div
                  key={category.name}
                  className="rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 px-5 py-5 transition hover:border-[var(--color-accent)]/30 hover:bg-white/5"
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-semibold text-white"
                    style={{ backgroundColor: category.accent }}
                  >
                    {category.glyph}
                  </div>
                  <p className="font-medium text-white">{category.name}</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {category.count}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="p-6">
            <SectionHeading
              eyebrow="How It Works"
              title="Simple when it should be. Reliable where it matters."
              description="The product flow stays calm on the surface while handling payment verification and access state complexity behind the scenes."
            />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {howItWorks.map((item) => (
                <div
                  key={item.step}
                  className="relative overflow-hidden rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 px-5 py-6"
                >
                  <div className="absolute end-4 top-4 text-5xl font-semibold tracking-[-0.06em] text-white/5">
                    {item.step}
                  </div>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--color-accent)]/30 bg-[color-mix(in_srgb,var(--color-accent)_12%,transparent)] text-sm font-semibold text-[var(--color-accent)]">
                    {item.step}
                  </div>
                  <p className="text-base font-medium text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-6">
            <div>
              <SectionHeading
                eyebrow="RTL Ready"
                title="Built for English, Persian, and Russian from the start."
                description="Direction changes are structural, not cosmetic. The shell already supports locale switching and html dir/lang updates."
              />
              <div className="mt-6 flex flex-wrap gap-2">
                <Badge tone="accent">English / LTR</Badge>
                <Badge>فارسی / RTL</Badge>
                <Badge>Русский / LTR</Badge>
              </div>
            </div>
            <div className="mt-8 rounded-[24px] border border-[var(--color-border-subtle)] bg-black/15 p-4">
              <p className="text-sm font-medium text-white">
                Three product pillars
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">
                    Discovery
                  </span>
                  <span className="text-[var(--color-accent)]">Landing + Catalog</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Trust</span>
                  <span className="text-[var(--color-accent)]">Detail + Pricing</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">
                    Listening
                  </span>
                  <span className="text-[var(--color-accent)]">Player + Library</span>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <div className="sticky bottom-4 z-20">
          <Card className="border-[var(--color-border-subtle)]/80 px-4 py-4 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-end rounded-2xl px-3 py-3 text-xs font-semibold text-white/70"
                  style={{ backgroundColor: featuredBooks[0].coverAccent }}
                >
                  TPoM
                </div>
                <div>
                  <p className="font-medium text-white">{featuredBooks[0].title}</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {featuredBooks[0].author}
                  </p>
                </div>
              </div>
              <div className="flex-1">
                <div className="mb-2 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                  <span>1:22:14</span>
                  <span>Now playing preview</span>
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
