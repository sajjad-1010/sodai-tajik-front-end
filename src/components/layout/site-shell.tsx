import type { ReactNode } from "react";
import { AuthPreview } from "@/components/layout/auth-preview";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ShellNav } from "@/components/layout/shell-nav";
import { ShellSubnav } from "@/components/layout/shell-subnav";
import { SiteFooter } from "@/components/layout/site-footer";
import { TextInput } from "@/components/ui/text-input";
import { siteConfig } from "@/lib/config/site";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#120d06]"
      >
        Skip to content
      </a>
      <header className="border-b border-[var(--color-border-subtle)] bg-black/10">
        <div className="container-shell py-5">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="space-y-1">
              <p className="text-lg font-semibold tracking-[-0.04em] text-white">
                {siteConfig.name}
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">
                {siteConfig.tagline}
              </p>
            </div>
            <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
              <div className="min-w-[220px] flex-1 md:max-w-xs">
                <TextInput
                  placeholder="Search books..."
                  aria-label="Search books"
                />
              </div>
              <LocaleSwitcher />
              <AuthPreview />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <ShellNav />
            <p className="text-sm text-[var(--color-text-muted)]">
              Discovery, trust, and listening experience share one shell.
            </p>
          </div>
        </div>
      </header>
      <ShellSubnav />
      <main id="main-content" className="container-shell py-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
