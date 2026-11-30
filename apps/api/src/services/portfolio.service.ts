import { randomUUID } from "node:crypto";
import type { CreatePortfolioInput, Portfolio } from "../types/index.js";
import type { PortfolioStore } from "../store/index.js";

/** Creates saved portfolio templates and retrieves them from the store. */
export class PortfolioService {
  /** Receives the dependencies and settings this instance needs. */
  constructor(private readonly store: PortfolioStore) {}

  /** Copies validated holdings, supplies an ID and default name, and saves the portfolio. */
  create(input: CreatePortfolioInput): Portfolio {
    const holdings = input.holdings.map((holding) => ({
      symbol: holding.symbol,
      allocationPercent: holding.allocationPercent,
      ...(holding.marketPrice === undefined ? {} : { marketPrice: holding.marketPrice }),
    }));

    return this.store.add({
      id: randomUUID(),
      name: input.name ?? "Untitled portfolio",
      holdings,
      createdAt: new Date().toISOString(),
    });
  }

  /** Returns portfolios saved in this process. */
  list(): Portfolio[] {
    return this.store.list();
  }
}
