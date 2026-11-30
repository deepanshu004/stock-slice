import rateLimit from "express-rate-limit";

/** Creates a separate per-IP limiter allowing up to 60 order requests per minute. */
export function createOrderRateLimiter() {
  return rateLimit({ windowMs: 60_000, limit: 60, standardHeaders: "draft-7", legacyHeaders: false });
}
