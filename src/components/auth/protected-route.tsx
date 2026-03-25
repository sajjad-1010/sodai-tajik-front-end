"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/providers/auth-provider";

type ProtectedRouteProps = {
  children: ReactNode;
};

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, isRefreshing, status } = useAuth();

  useEffect(() => {
    if (status === "expired_refresh_token" || status === "logged_out") {
      router.replace("/login");
    }
  }, [router, status]);

  if (isRefreshing) {
    return (
      <Card className="p-8 text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-accent)]/20 border-t-[var(--color-accent)]" />
        <p className="text-lg font-medium text-white">Refreshing session...</p>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Access token expired. Refreshing silently before resuming the protected
          route.
        </p>
      </Card>
    );
  }

  if (!isAuthenticated) {
    return (
      <Card className="p-8 text-center">
        <p className="text-lg font-medium text-white">Redirecting to login...</p>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          This route requires a valid session.
        </p>
      </Card>
    );
  }

  return children;
}
