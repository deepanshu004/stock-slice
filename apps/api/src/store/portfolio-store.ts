import type { Portfolio } from "../types/index.js";

/** Keeps saved model portfolios in memory for the lifetime of this store instance. */
export class PortfolioStore {
  private readonly portfolios = new Map<string, Portfolio>();

  /** Stores a portfolio under its ID and returns it. */
  add(portfolio: Portfolio): Portfolio {
    this.portfolios.set(portfolio.id, portfolio);
    return portfolio;
  }

  /** Returns all saved portfolios. */
  list(): Portfolio[] {
    return [...this.portfolios.values()].reverse();
  }
}
