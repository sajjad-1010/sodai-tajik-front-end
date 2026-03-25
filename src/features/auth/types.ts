export type SessionStatus =
  | "valid_session"
  | "expired_access_token"
  | "expired_refresh_token"
  | "logged_out";
