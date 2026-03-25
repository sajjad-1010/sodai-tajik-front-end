import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export default function LoginPage() {
  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Login"
        title="Login route scaffolded."
        description="This route will connect to the auth resource and session flow defined in the design brief."
      />
    </SiteShell>
  );
}
