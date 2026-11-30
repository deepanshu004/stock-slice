import type { CreatePortfolioInput } from "./portfolio.js";

/** Portfolio-based calculation input. The API service uses this shape for buys; sells use quantities instead. */
export interface CreateOrderInput {
  type: "BUY" | "SELL";
  amount: number;
  portfolio: CreatePortfolioInput;
}

/** A portfolio investment request restricted to the BUY order type. */
export interface BuyOrderInput extends Omit<CreateOrderInput, "type"> {
  type: "BUY";
}

/** The stock symbols and quantities the user wants to sell from their owned positions. */
export interface SellOrderInput {
  type: "SELL";
  positions: { symbol: string; quantity: number }[];
}

/** Either a buy or a sell request, with an optional date for testing New York scheduling. */
export type PlaceOrderInput = (BuyOrderInput | SellOrderInput) & {
  simulationDate?: string | undefined;
};

/** Number of decimal places supported for shares; runtime configuration restricts it to 0 through 10. */
export type SharePrecision = number;

/** One stock’s share of an order, including its quantity, estimated value, and rounding residual. */
export interface OrderAllocation {
  symbol: string;
  allocationPercent: number;
  price: number;
  amount: number;
  shares: number;
  estimatedTradeValue: number;
  /** USD left after rounding shares down; reported but not refunded to the wallet. */
  unallocatedAmount: number;
}

/** The calculated order saved in history and returned by the API. Scheduled status does not defer account updates in this demo. */
export interface Order {
  id: string;
  type: "BUY" | "SELL";
  amount: number;
  portfolioName: string;
  allocations: OrderAllocation[];
  /** UTC timestamp of immediate execution or the simulated future execution time. */
  executionAt: string;
  executionTimezone: "America/New_York";
  createdAt: string;
  status: "SCHEDULED" | "COMPLETED";
  /** Optional YYYY-MM-DD test date; when present, createdAt represents noon in New York on this date. */
  simulationDate?: string;
}

