import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "surface rounded-[28px] shadow-[0_20px_80px_rgba(0,0,0,0.24)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
