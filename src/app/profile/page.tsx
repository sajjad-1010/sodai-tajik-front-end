import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export default function ProfilePage() {
  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Profile"
        title="Profile route scaffolded."
        description="This route will be used for account overview, library summary, purchase history, and logout actions."
      />
    </SiteShell>
  );
}
