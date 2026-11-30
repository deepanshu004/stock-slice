import { DateTime } from "luxon";
import { createOrder, createSellOrder } from "../domain/index.js";
import type { PlaceOrderInput, Order, SharePrecision } from "../types/index.js";
import type { OrderStore } from "../store/index.js";
import type { AccountService } from "./account/account.service.js";

/** Coordinates order calculations, account checks, and order storage without depending on Express. */
export class OrderService {
  /** Receives the dependencies and settings this instance needs. */
  constructor(
    private readonly store: OrderStore,
    private readonly sharePrecision: SharePrecision,
    private readonly accountService: AccountService,
  ) {}

  /** Calculates an order and prepares account changes before saving history and committing. Rejected orders do not change account state. */
  create(input: PlaceOrderInput): Order {
    // A test date represents noon in New York, rather than the actual submission time.
    const now = input.simulationDate
      ? DateTime.fromISO(input.simulationDate, { zone: "America/New_York" }).set({ hour: 12 }).toJSDate()
      : new Date();
    let order: Order;
    let commit: () => void;
    if (input.type === "BUY") {
      order = createOrder(input, this.sharePrecision, now);
      commit = this.accountService.prepareBuy(order);
    } else {
      const sale = this.accountService.prepareSell(input);
      order = createSellOrder(sale.positions, now);
      commit = sale.commit;
    }
    // Account validation has already succeeded; commit applies the prepared snapshot.
    // Weekend orders also update the account now; no background execution worker exists.
    const stored = this.store.add(input.simulationDate ? { ...order, simulationDate: input.simulationDate } : order);
    commit();
    return stored;
  }

  /** Looks up an order by ID, returning undefined if it does not exist. */
  get(id: string): Order | undefined {
    return this.store.get(id);
  }

  /** Returns order history in reverse insertion order. */
  list(): Order[] {
    return this.store.list();
  }

  /** Reports the number of stored orders. */
  get count(): number {
    return this.store.size;
  }
}
