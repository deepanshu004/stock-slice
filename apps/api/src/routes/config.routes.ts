import { Router } from "express";
import type { AppConfig } from "../config/index.js";
import { ConfigController } from "../controllers/index.js";

export function createConfigRouter(config: AppConfig): Router {
  const router = Router();
  const controller = new ConfigController(config);

  router.get("/", controller.get);

  return router;
}
