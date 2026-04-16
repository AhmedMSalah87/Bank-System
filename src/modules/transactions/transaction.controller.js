import { Router } from "express";
import {
  depositAmount,
  getAllTransactions,
  getTransaction,
  getTransactionsSummary,
  transferAmount,
  withdrawAmount,
} from "./transaction.service.js";
import { authMiddleware } from "../../common/middleware/auth.js";

export const transactionRouter = Router();

transactionRouter.get("/me", authMiddleware, getAllTransactions);
transactionRouter.get("/:id", authMiddleware, getTransaction);
transactionRouter.post("/deposit", authMiddleware, depositAmount);
transactionRouter.post("/withdraw", authMiddleware, withdrawAmount);
transactionRouter.post("/transfer", authMiddleware, transferAmount);
transactionRouter.get("/me/summary", authMiddleware, getTransactionsSummary);
