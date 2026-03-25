import { AuthEntry } from "@/components/auth/auth-entry";
import { SiteShell } from "@/components/layout/site-shell";

export default function RegisterPage() {
  return (
    <SiteShell>
      <AuthEntry
        eyebrow="Register"
        title="Create an account before buying or listening."
        description="This route is the mock account-creation entry point while the real auth backend is still pending."
        mode="register"
      />
    </SiteShell>
  );
}
