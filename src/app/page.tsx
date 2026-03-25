import { SiteShell } from "@/components/layout/site-shell";
import { PlaceholderCard } from "@/components/ui/placeholder-card";
import { appRoutes, productPillars } from "@/lib/config/site";

export default function Home() {
  return (
    <SiteShell>
      <section className="surface rounded-[28px] px-6 py-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)] sm:px-8">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-secondary)]">
          <span className="rounded-full border border-[var(--color-border-subtle)] px-3 py-1 text-accent">
            Phase 1
          </span>
          <span>Next.js App Router scaffold is in place.</span>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                sodai tajik
              </p>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Frontend foundation for a premium audiobook platform.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:text-lg">
                The project scaffold is ready with App Router, Tailwind, route
                placeholders, mock-data structure, and shared providers prepared
                for locale, auth, and player flows.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {productPillars.map((pillar) => (
                <PlaceholderCard
                  key={pillar.title}
                  title={pillar.title}
                  description={pillar.description}
                />
              ))}
            </div>
          </div>
          <div className="surface rounded-[24px] p-5">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              Route Scaffold
            </p>
            <div className="space-y-3">
              {appRoutes.map((route) => (
                <a
                  key={route.href}
                  href={route.href}
                  className="flex items-center justify-between rounded-2xl border border-[var(--color-border-subtle)] px-4 py-3 transition hover:border-[var(--color-accent)]/50 hover:bg-white/2"
                >
                  <div>
                    <p className="font-medium text-white">{route.label}</p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {route.href}
                    </p>
                  </div>
                  <span className="text-sm text-[var(--color-accent)]">
                    Open
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
