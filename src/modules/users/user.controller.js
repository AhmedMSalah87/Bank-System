import { Router } from "express";
import { createUser, signIn } from "./user.service.js";
import { authMiddleware } from "../../common/middleware/auth.js";
import { validate } from "../../common/middleware/validate.js";
import { signInSchema, signUpSchema } from "./user.validation.js";
import { generateObjectId } from "../../common/middleware/generateObjectId.js";
import {
  emailLimiter,
  ipLimiter,
  uploadLimiter,
} from "../../common/middleware/rateLimiter.js";
import { accountRouter } from "../bankAccount/bankAccount.controller.js";
import { transactionRouter } from "../transactions/transaction.controller.js";

export const userRouter = Router();

userRouter.use("/accounts", accountRouter);
userRouter.use("/transactions", transactionRouter);

userRouter.post(
  "/signup",
  validate(signUpSchema),
  generateObjectId,
  createUser,
);
userRouter.post("/signin", emailLimiter, validate(signInSchema), signIn);
