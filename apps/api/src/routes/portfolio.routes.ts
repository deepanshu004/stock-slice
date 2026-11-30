import { Router } from "express";
import { PortfolioController } from "../controllers/index.js";
import type { PortfolioService } from "../services/index.js";

/** Connects portfolio endpoint paths to their controller handlers and any route-specific middleware. */
export function createPortfolioRouter(portfolioService: PortfolioService): Router {
  const router = Router();
  const controller = new PortfolioController(portfolioService);

  router.post("/", controller.create);
  router.get("/", controller.list);

  return router;
}
