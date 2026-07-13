// Best-effort in-memory login throttle. Resets on server restart / serverless cold start —
// a reasonable deterrent for a single-admin personal site, not a substitute for a real
// distributed rate limiter at higher scale.

interface Attempt {
  count: number;
  firstAttemptAt: number;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

const attempts = new Map<string, Attempt>();

export function checkLoginRateLimit(key: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const record = attempts.get(key);

  if (!record || now - record.firstAttemptAt > WINDOW_MS) {
    attempts.set(key, { count: 1, firstAttemptAt: now });
    return { allowed: true };
  }

  if (record.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSeconds: Math.ceil((record.firstAttemptAt + WINDOW_MS - now) / 1000) };
  }

  record.count += 1;
  return { allowed: true };
}

export function resetLoginRateLimit(key: string): void {
  attempts.delete(key);
}
