import rateLimit from "express-rate-limit";

/** Creates a separate per-IP limiter allowing up to 30 demo funding requests per minute. */
export function createTopUpRateLimiter() {
  return rateLimit({ windowMs: 60_000, limit: 30, standardHeaders: "draft-7", legacyHeaders: false });
}
