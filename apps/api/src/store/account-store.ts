import type { AccountState } from "../types/index.js";

/** Copies the account and each position so callers cannot change stored state through a snapshot. */
function copyState(state: AccountState): AccountState {
  return { balanceCents: state.balanceCents, positions: state.positions.map((position) => ({ ...position })) };
}

/** Owns the in-memory wallet and positions, exposing copies and prepared updates instead of direct mutation. */
export class AccountStore {
  private state: AccountState = { balanceCents: 0, positions: [] };

  /** Returns a copy for reading or preparing changes without mutating the live account. */
  snapshot(): AccountState {
    return copyState(this.state);
  }

  // Validate and copy before order history changes. The returned commit only swaps prepared state.
  /** Validates and copies a candidate account state. Returns a function that applies it later; calling prepare alone changes nothing. */
  prepare(state: AccountState): () => void {
    if (!Number.isSafeInteger(state.balanceCents) || state.balanceCents < 0) {
      throw new RangeError("Wallet balance must be a nonnegative safe integer in cents");
    }
    const symbols = new Set<string>();
    for (const position of state.positions) {
      const marketValueCents = Math.round(position.quantity * position.price * 100);
      if (!/^[A-Z0-9.-]{1,12}$/.test(position.symbol) || symbols.has(position.symbol)
        || !Number.isFinite(position.quantity) || position.quantity <= 0
        || !Number.isFinite(position.price) || position.price <= 0
        || !Number.isSafeInteger(marketValueCents) || marketValueCents < 0) {
        throw new RangeError("Positions must have unique symbols, positive quantities, and finite prices and values");
      }
      symbols.add(position.symbol);
    }
    const prepared = copyState(state);
    return () => { this.state = prepared; };
  }
}
