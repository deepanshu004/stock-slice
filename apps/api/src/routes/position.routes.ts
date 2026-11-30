import { Router } from "express";
import { PositionController } from "../controllers/index.js";
import type { AccountService } from "../services/index.js";

export function createPositionRouter(accountService: AccountService): Router {
  const router = Router();
  const controller = new PositionController(accountService);
  router.get("/", controller.list);
  return router;
}
