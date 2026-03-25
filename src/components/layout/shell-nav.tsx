"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { appRoutes } from "@/lib/config/site";
import { cn } from "@/lib/utils";

export function ShellNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-secondary)]"
    >
      {appRoutes.map((route) => {
        const isActive =
          pathname === route.href ||
          (route.href !== "/" && pathname.startsWith(route.href));

        return (
          <Link
            key={route.href}
            href={route.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full border px-3 py-2 transition",
              isActive
                ? "border-[var(--color-accent)]/40 bg-[color-mix(in_srgb,var(--color-accent)_12%,transparent)] text-white"
                : "border-transparent hover:border-[var(--color-border-subtle)] hover:text-white",
            )}
          >
            {route.label}
          </Link>
        );
      })}
    </nav>
  );
}
