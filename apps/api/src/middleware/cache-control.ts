import type { RequestHandler } from "express";

/** Prevents clients and intermediaries from caching changing account and order responses. */
export const cacheControl: RequestHandler = (_request, response, next) => {
  response.setHeader("Cache-Control", "no-store");
  next();
};
