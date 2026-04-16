import { Router } from "express";
import { getAccountDetails } from "./bankAccount.service.js";
import { authMiddleware } from "../../common/middleware/auth.js";

export const accountRouter = Router();
accountRouter.get("/me", authMiddleware, getAccountDetails);
