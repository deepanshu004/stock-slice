import { Router } from "express";
import type { AppConfig } from "../config/index.js";
import { ConfigController } from "../controllers/index.js";

/** Connects config endpoint paths to their controller handlers and any route-specific middleware. */
export function createConfigRouter(config: AppConfig): Router {
  const router = Router();
  const controller = new ConfigController(config);

  router.get("/", controller.get);

  return router;
}
