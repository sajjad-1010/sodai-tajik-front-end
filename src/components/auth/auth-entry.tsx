"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { useAuth } from "@/providers/auth-provider";

type AuthEntryProps = {
  eyebrow: string;
  title: string;
  description: string;
  mode: "login" | "register";
};

export function AuthEntry({
  eyebrow,
  title,
  description,
  mode,
}: AuthEntryProps) {
  const { signIn, status, scenario } = useAuth();

  return (
    <Card className="mx-auto max-w-3xl p-6 sm:p-8">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <Badge tone={scenario.isAuthenticated ? "success" : "warning"}>
          {status}
        </Badge>
        <Badge>{mode}</Badge>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 px-4 py-4">
          <p className="font-medium text-white">Mock auth behavior</p>
          <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
            Signing in switches the session to `valid_session` so protected routes
            become accessible before the real JWT backend is connected.
          </p>
        </div>
        <div className="rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 px-4 py-4">
          <p className="font-medium text-white">Why this page exists</p>
          <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
            It keeps redirect and route-guard behavior testable without blocking
            UI progress on backend auth integration.
          </p>
        </div>
      </div>
      <div className="mt-6">
        <Button onClick={signIn}>
          {mode === "login" ? "Sign in now" : "Create account"}
        </Button>
      </div>
    </Card>
  );
}
