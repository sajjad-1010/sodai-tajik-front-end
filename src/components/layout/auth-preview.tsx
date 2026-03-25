"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";

export function AuthPreview() {
  const { scenario, isRefreshing, signIn, signOut, expireAccess, expireRefresh } =
    useAuth();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone={scenario.isAuthenticated ? "success" : "warning"}>
        {isRefreshing ? "refreshing..." : scenario.status}
      </Badge>
      <Button variant="ghost" size="sm" onClick={signIn}>
        Login
      </Button>
      <Button variant="secondary" size="sm" onClick={expireAccess}>
        Expire Access
      </Button>
      <Button variant="secondary" size="sm" onClick={expireRefresh}>
        Expire Refresh
      </Button>
      <Button variant="primary" size="sm" onClick={signOut}>
        Logout
      </Button>
    </div>
  );
}
