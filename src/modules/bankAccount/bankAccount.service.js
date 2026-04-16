import { DatabaseRepository } from "../../db/db.repository.js";
import { bankAccountModel } from "../../db/models/bankAccount.model.js";

export const accountRepo = new DatabaseRepository(bankAccountModel);
export const getAccountDetails = async (req, res, next) => {
  const account = await accountRepo.findOne({ userId: req.user.id });
  res.status(200).json(account);
};
