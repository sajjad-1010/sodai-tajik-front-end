import type { ReactNode } from "react";

type ErrorStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function ErrorState({
  title,
  description,
  action,
}: ErrorStateProps) {
  return (
    <div className="rounded-[28px] border border-[#5b2420] bg-[#1b0e0d] px-6 py-12 text-center">
      <p className="mb-2 text-lg font-medium text-[#ef7d73]">{title}</p>
      <p className="mx-auto mb-5 max-w-md text-sm leading-6 text-[#d8aea9]">
        {description}
      </p>
      {action}
    </div>
  );
}
