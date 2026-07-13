// Shared between session.ts (Node runtime) and middleware.ts (Edge runtime) — keep this file
// free of any Node-only imports.
export const SESSION_COOKIE_NAME = "admin_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 days
