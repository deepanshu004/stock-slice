import { Router } from "express";
import { WalletController } from "../controllers/index.js";
import { createTopUpRateLimiter } from "../middleware/index.js";
import type { AccountService } from "../services/index.js";

/** Connects wallet endpoint paths to their controller handlers and any route-specific middleware. */
export function createWalletRouter(accountService: AccountService): Router {
  const router = Router();
  const controller = new WalletController(accountService);
  router.get("/", controller.get);
  router.post("/top-ups", createTopUpRateLimiter(), controller.topUp);
  return router;
}
