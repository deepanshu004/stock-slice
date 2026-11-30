import type { RequestHandler } from "express";
import { createPlaceOrderSchema } from "../schemas/index.js";
import type { OrderService } from "../services/index.js";

/** Handles order HTTP requests. Validation and responses belong here; calculations and account changes belong in services. */
export class OrderController {
  private readonly schema;

  /** Receives the dependencies and settings this instance needs. */
  constructor(private readonly orderService: OrderService, sharePrecision: number) {
    this.schema = createPlaceOrderSchema(sharePrecision);
  }

  // Arrow handlers preserve this when Express calls them as callbacks.
  /** Validates a buy or sell request and returns the created order with HTTP 201. */
  readonly create: RequestHandler = (request, response) => {
    const input = this.schema.parse(request.body);
    const order = this.orderService.create(input);
    response.status(201).json({ data: order });
  };

  /** Returns stored orders and their count. */
  readonly list: RequestHandler = (_request, response) => {
    response.json({ data: this.orderService.list(), count: this.orderService.count });
  };

  /** Returns one order, or HTTP 404 when its ID is unknown. */
  readonly get: RequestHandler<{ id: string }> = (request, response) => {
    const order = this.orderService.get(request.params.id);
    if (!order) {
      response.status(404).json({ error: { code: "ORDER_NOT_FOUND", message: "Order not found" } });
      return;
    }
    response.json({ data: order });
  };
}
