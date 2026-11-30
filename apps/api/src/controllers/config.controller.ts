import type { RequestHandler } from "express";
import type { AppConfig } from "../config/index.js";

/** Exposes the trading settings needed by the frontend. */
export class ConfigController {
  /** Receives the dependencies and settings this instance needs. */
  constructor(private readonly config: AppConfig) {}

  /** Returns share precision, the fallback stock price, and currency. */
  readonly get: RequestHandler = (_request, response) => {
    response.json({ sharePrecision: this.config.sharePrecision, defaultPrice: 100, currency: "USD" });
  };
}
