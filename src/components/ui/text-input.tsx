import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

export function TextInput({ className, ...props }: TextInputProps) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-full border border-[var(--color-border-subtle)] bg-white/4 px-4 text-sm text-white outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]/60 focus:bg-white/6",
        className,
      )}
      {...props}
    />
  );
}
