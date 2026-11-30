import type { CreatePortfolioInput } from "./portfolio.js";

export interface CreateOrderInput {
  type: "BUY" | "SELL";
  amount: number;
  portfolio: CreatePortfolioInput;
}

export interface BuyOrderInput extends Omit<CreateOrderInput, "type"> {
  type: "BUY";
}

export interface SellOrderInput {
  type: "SELL";
  positions: { symbol: string; quantity: number }[];
}

export type PlaceOrderInput = (BuyOrderInput | SellOrderInput) & {
  simulationDate?: string | undefined;
};

export type SharePrecision = number;

export interface OrderAllocation {
  symbol: string;
  allocationPercent: number;
  price: number;
  amount: number;
  shares: number;
  estimatedTradeValue: number;
  unallocatedAmount: number;
}

export interface Order {
  id: string;
  type: "BUY" | "SELL";
  amount: number;
  portfolioName: string;
  allocations: OrderAllocation[];
  executionAt: string;
  executionTimezone: "America/New_York";
  createdAt: string;
  status: "SCHEDULED" | "COMPLETED";
  simulationDate?: string;
}

