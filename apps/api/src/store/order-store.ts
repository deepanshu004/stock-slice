import type { Order } from "../types/index.js";

/** Keeps order history in a per-instance Map. Data is lost when the API process restarts. */
export class OrderStore {
  private readonly orders = new Map<string, Order>();

  /** Stores the order under its ID and returns it. */
  add(order: Order): Order {
    this.orders.set(order.id, order);
    return order;
  }

  /** Looks up an order by ID. */
  get(id: string): Order | undefined {
    return this.orders.get(id);
  }

  /** Returns orders newest insertion first. */
  list(): Order[] {
    return [...this.orders.values()].reverse();
  }

  /** Reports how many orders are stored. */
  get size(): number {
    return this.orders.size;
  }
}
