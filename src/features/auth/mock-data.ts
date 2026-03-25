import type { AuthScenario } from "@/types";

export const authScenarios: AuthScenario[] = [
  {
    status: "valid_session",
    description: "User has a valid access token and can open protected routes.",
    isAuthenticated: true,
  },
  {
    status: "expired_access_token",
    description: "Frontend should silently refresh access before interrupting UX.",
    isAuthenticated: true,
  },
  {
    status: "expired_refresh_token",
    description: "User must be redirected to login after refresh fails.",
    isAuthenticated: false,
  },
  {
    status: "logged_out",
    description: "No protected route access should remain after logout.",
    isAuthenticated: false,
  },
];
