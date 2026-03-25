import { Badge } from "@/components/ui/badge";
import { shellDomains } from "@/lib/config/site";

export function ShellSubnav() {
  return (
    <div className="border-b border-[var(--color-border-subtle)] bg-black/10">
      <div className="container-shell flex flex-wrap items-center gap-2 py-3">
        <Badge tone="accent">API Resources</Badge>
        {shellDomains.map((domain) => (
          <span
            key={domain}
            className="rounded-full border border-[var(--color-border-subtle)] px-3 py-1 text-xs text-[var(--color-text-secondary)]"
          >
            {domain}
          </span>
        ))}
      </div>
    </div>
  );
}
