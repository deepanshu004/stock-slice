import type { RequestHandler } from "express";
import { topUpSchema } from "../schemas/index.js";
import type { AccountService } from "../services/index.js";

/** Exposes the wallet balance and validates requests to add simulated funds. */
export class WalletController {
  /** Receives the dependencies and settings this instance needs. */
  constructor(private readonly accountService: AccountService) {}

  /** Returns the current wallet balance in USD. */
  readonly get: RequestHandler = (_request, response) => {
    response.json({ data: this.accountService.wallet() });
  };

  /** Validates demo funding and returns the updated wallet with HTTP 201. */
  readonly topUp: RequestHandler = (request, response) => {
    const input = topUpSchema.parse(request.body);
    response.status(201).json({ data: this.accountService.topUp(input) });
  };
}
