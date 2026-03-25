import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export default function LibraryPage() {
  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Library"
        title="Protected library route scaffolded."
        description="This route will host the user's purchased books, progress states, and resume-listening entry points."
      />
    </SiteShell>
  );
}
