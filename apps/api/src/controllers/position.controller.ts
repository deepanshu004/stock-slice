import type { RequestHandler } from "express";
import type { AccountService } from "../services/index.js";

/** Returns the stocks currently owned by the demo account. */
export class PositionController {
  /** Receives the dependencies and settings this instance needs. */
  constructor(private readonly accountService: AccountService) {}

  /** Returns owned quantities, reference prices, and calculated values. */
  readonly list: RequestHandler = (_request, response) => {
    const positions = this.accountService.positions();
    response.json({ data: positions, count: positions.length });
  };
}
