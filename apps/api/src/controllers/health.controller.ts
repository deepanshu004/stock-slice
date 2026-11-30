import type { RequestHandler } from "express";
import type { OrderService } from "../services/index.js";

/** Reports that the process is running and how many orders it holds in memory. */
export class HealthController {
  /** Receives the dependencies and settings this instance needs. */
  constructor(private readonly orderService: OrderService) {}

  /** Returns process health and the current in-memory order count. */
  readonly get: RequestHandler = (_request, response) => {
    response.json({ status: "ok", storage: "in-memory", orders: this.orderService.count });
  };
}
