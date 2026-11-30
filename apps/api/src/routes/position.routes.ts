import { Router } from "express";
import { PositionController } from "../controllers/index.js";
import type { AccountService } from "../services/index.js";

/** Connects position endpoint paths to their controller handlers and any route-specific middleware. */
export function createPositionRouter(accountService: AccountService): Router {
  const router = Router();
  const controller = new PositionController(accountService);
  router.get("/", controller.list);
  return router;
}
