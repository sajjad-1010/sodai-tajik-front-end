import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export default function PaymentSuccessPage() {
  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Payment Success"
        title="Verification-first payment success route scaffolded."
        description="This route will start in a pending verification state and poll the backend before exposing access."
      />
    </SiteShell>
  );
}
