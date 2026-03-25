import { shellFooterLinks, siteConfig } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--color-border-subtle)] bg-black/10">
      <div className="container-shell grid gap-8 py-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-2">
          <p className="text-lg font-semibold tracking-[-0.04em] text-white">
            {siteConfig.name}
          </p>
          <p className="max-w-xl text-sm leading-6 text-[var(--color-text-secondary)]">
            Premium audiobook frontend foundation with discovery, trust, and
            listening experience built into the route structure from day one.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-[var(--color-text-secondary)] sm:grid-cols-4 md:grid-cols-2">
          {shellFooterLinks.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[var(--color-border-subtle)] px-4 py-3"
            >
              <p className="font-medium text-white">{item.label}</p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
