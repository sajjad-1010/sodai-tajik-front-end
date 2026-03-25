import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export default function RegisterPage() {
  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Register"
        title="Register route scaffolded."
        description="This route is reserved for the account creation flow around the auth domain."
      />
    </SiteShell>
  );
}
