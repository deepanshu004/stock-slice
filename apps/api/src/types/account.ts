/** Wallet data returned to the browser; balance is expressed in USD dollars. */
export interface Wallet {
  balance: number;
  currency: "USD";
  paymentMode: "demo";
}

/** An owned stock quantity and its last simulated purchase price, not a live quote. */
export interface AccountPosition {
  symbol: string;
  quantity: number;
  price: number;
}

/** An owned stock with its calculated value in USD for display. */
export interface Position extends AccountPosition {
  marketValue: number;
}

/** Internal account snapshot; money is kept in integer cents to avoid fractional-cent balances. */
export interface AccountState {
  balanceCents: number;
  positions: AccountPosition[];
}

/** Input for simulated funding. No real card details or payment processing are involved. */
export interface TopUpInput {
  amount: number;
  paymentMethod: "demo-card";
}
