import type { ReactNode } from "react";
import Link from "next/link";
import { appRoutes, siteConfig } from "@/lib/config/site";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--color-border-subtle)] bg-black/10">
        <div className="container-shell flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <p className="text-lg font-semibold tracking-[-0.04em] text-white">
              {siteConfig.name}
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">
              {siteConfig.tagline}
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            {appRoutes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="rounded-full border border-transparent px-3 py-2 transition hover:border-[var(--color-border-subtle)] hover:text-white"
              >
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="container-shell py-10">{children}</main>
    </div>
  );
}
