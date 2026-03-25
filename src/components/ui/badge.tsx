import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "accent" | "neutral" | "success" | "warning" | "danger";

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

const toneClasses: Record<BadgeTone, string> = {
  accent:
    "border border-[var(--color-accent)]/30 bg-[color-mix(in_srgb,var(--color-accent)_15%,transparent)] text-[var(--color-accent)]",
  neutral:
    "border border-[var(--color-border-subtle)] bg-white/4 text-[var(--color-text-secondary)]",
  success: "border border-[#1f5232] bg-[#102117] text-[#71d89a]",
  warning: "border border-[#5a3d12] bg-[#261b0d] text-[#f0b24b]",
  danger: "border border-[#5b2420] bg-[#2a1010] text-[#ef7d73]",
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
