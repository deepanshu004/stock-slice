/** One stock’s target percentage in a model portfolio, with an optional simulated price. */
export interface Holding {
  symbol: string;
  allocationPercent: number;
  marketPrice?: number | undefined;
}

/** The name and target holdings needed to create a reusable model portfolio. */
export interface CreatePortfolioInput {
  name?: string | undefined;
  holdings: Holding[];
}

/** A saved model portfolio with an ID and creation time; it is a template, not owned stock. */
export interface Portfolio {
  id: string;
  name: string;
  holdings: Holding[];
  createdAt: string;
}
