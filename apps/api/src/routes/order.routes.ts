import { Router } from "express";
import { OrderController } from "../controllers/index.js";
import { createOrderRateLimiter } from "../middleware/index.js";
import type { OrderService } from "../services/index.js";

/** Connects order endpoint paths to their controller handlers and any route-specific middleware. */
export function createOrderRouter(orderService: OrderService, sharePrecision: number): Router {
  const router = Router();
  const controller = new OrderController(orderService, sharePrecision);

  router.post("/", createOrderRateLimiter(), controller.create);
  router.get("/", controller.list);
  router.get("/:id", controller.get);

  return router;
}
