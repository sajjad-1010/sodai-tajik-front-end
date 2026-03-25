import { AuthEntry } from "@/components/auth/auth-entry";
import { SiteShell } from "@/components/layout/site-shell";

export default function LoginPage() {
  return (
    <SiteShell>
      <AuthEntry
        eyebrow="Login"
        title="Sign in to access your library, player, and profile."
        description="This route acts as the mock auth entry point while JWT flows are still backend-free."
        mode="login"
      />
    </SiteShell>
  );
}
