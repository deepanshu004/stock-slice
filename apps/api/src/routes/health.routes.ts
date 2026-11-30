import { Router } from "express";
import { HealthController } from "../controllers/index.js";
import type { OrderService } from "../services/index.js";

/** Connects health endpoint paths to their controller handlers and any route-specific middleware. */
export function createHealthRouter(orderService: OrderService): Router {
  const router = Router();
  const controller = new HealthController(orderService);

  router.get("/", controller.get);

  return router;
}
