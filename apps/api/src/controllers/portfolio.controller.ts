import type { RequestHandler } from "express";
import { portfolioSchema } from "../schemas/index.js";
import type { PortfolioService } from "../services/index.js";

/** Validates portfolio requests and translates service results into HTTP responses. */
export class PortfolioController {
  /** Receives the dependencies and settings this instance needs. */
  constructor(private readonly portfolioService: PortfolioService) {}

  /** Validates and saves a portfolio template, then returns HTTP 201. */
  readonly create: RequestHandler = (request, response) => {
    const input = portfolioSchema.parse(request.body);
    const portfolio = this.portfolioService.create(input);
    response.status(201).json({ data: portfolio });
  };

  /** Returns the saved portfolio templates. */
  readonly list: RequestHandler = (_request, response) => {
    const portfolios = this.portfolioService.list();
    response.json({ data: portfolios, count: portfolios.length });
  };
}
