import cors from "cors";
import express from "express";
import helmet from "helmet";
import { config, type AppConfig } from "./config/index.js";
import { errorHandler } from "./handlers/index.js";
import { cacheControl, requestLogger } from "./middleware/index.js";
import { createApiRouter } from "./routes/index.js";
import { OrderService, PortfolioService, AccountService } from "./services/index.js";
import { OrderStore, PortfolioStore, AccountStore } from "./store/index.js";

/** Optional configuration and stores supplied when building an app, allowing tests to use isolated state. */
interface AppDependencies {
  config?: AppConfig;
  orderStore?: OrderStore;
  portfolioStore?: PortfolioStore;
  accountStore?: AccountStore;
}

/** Builds an Express app with its middleware, services, and routes. Fresh default stores isolate each app instance. */
export function createApp({
  config: appConfig = config,
  orderStore = new OrderStore(),
  portfolioStore = new PortfolioStore(),
  accountStore = new AccountStore(),
}: AppDependencies = {}) {
  const app = express();
  const accountService = new AccountService(accountStore, appConfig.sharePrecision);
  const orderService = new OrderService(orderStore, appConfig.sharePrecision, accountService);
  const portfolioService = new PortfolioService(portfolioStore);

  app.disable("x-powered-by");
  app.disable("etag");
  app.use(helmet());
  app.use(cors({ origin: appConfig.corsOrigins }));
  app.use(cacheControl);
  app.use(express.json({ limit: "32kb" }));
  app.use(requestLogger);
  app.use("/api", createApiRouter({ config: appConfig, orderService, portfolioService, accountService }));
  app.use(errorHandler);

  return app;
}

export const app = createApp();
