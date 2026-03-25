"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";

export function SignOutButton() {
  const { signOut } = useAuth();

  return (
    <Button variant="danger" fullWidth onClick={signOut}>
      Sign out of all devices
    </Button>
  );
}
