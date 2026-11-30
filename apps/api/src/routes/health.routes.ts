import { Router } from "express";
import { HealthController } from "../controllers/index.js";
import type { OrderService } from "../services/index.js";

export function createHealthRouter(orderService: OrderService): Router {
  const router = Router();
  const controller = new HealthController(orderService);

  router.get("/", controller.get);

  return router;
}
