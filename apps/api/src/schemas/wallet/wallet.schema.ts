import { z } from "zod";
import { moneyAmountSchema } from "../money.schema.js";

/** Accepts only a valid funding amount and the simulated demo-card payment method. */
export const topUpSchema = z.object({
  amount: moneyAmountSchema,
  paymentMethod: z.literal("demo-card"),
}).strict();
