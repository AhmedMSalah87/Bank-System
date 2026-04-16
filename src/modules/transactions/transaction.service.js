import {
  statusEnum,
  transactionTypeEnum,
} from "../../common/enums/user.enum.js";
import { DatabaseRepository } from "../../db/db.repository.js";
import { transactionModel } from "../../db/models/transaction.model.js";
import { AppError } from "../../errors/appErrors.js";
import { accountRepo } from "../bankAccount/bankAccount.service.js";
import { userRepo } from "../users/user.service.js";

const transactionRepo = new DatabaseRepository(transactionModel);

export const getAllTransactions = async (req, res, next) => {
  const account = await accountRepo.findById(req.user._id);
  const transactions = await transactionRepo.findAll({
    accountId: account.userId,
  });

  res.status(200).json(transactions);
};

export const getTransaction = async (req, res, next) => {
  const { id } = req.params;
  const transaction = await transactionRepo.findById(id);
  res.status(200).json(transaction);
};

export const depositAmount = async (req, res, next) => {
  const { amount } = req.body;
  const account = await accountRepo.findOne({ userId: req.user._id });

  if (account.status === statusEnum.banned) {
    throw new AppError("user is banned from any transaction", 403);
  }
  if (amount < 0) {
    throw new AppError("amount must be positive", 400);
  }

  const transaction = await transactionRepo.create({
    accountId: account.userId,
    balanceBefore: account.balance,
    balanceAfter: account.balance + amount,
    transactionType: transactionTypeEnum.deposit,
    amount,
  });

  account.balance += amount;
  await account.save();

  res.status(201).json({
    message: `${amount} has been deposited successfully to account`,
    transaction,
  });
};

export const withdrawAmount = async (req, res, next) => {
  const { amount } = req.body;
  const account = await accountRepo.findOne({ userId: req.user._id });
  if (account.status === statusEnum.banned) {
    throw new AppError("user is banned from any transaction", 403);
  }
  if (amount < 0) {
    throw new AppError("amount must be positive", 400);
  }
  if (account.balance < amount) {
    throw new AppError(
      `balance insufficient. you only have ${account.balance}`,
    );
  }
  const transaction = await transactionRepo.create({
    accountId: account.userId,
    balanceBefore: account.balance,
    balanceAfter: account.balance - amount,
    transactionType: transactionTypeEnum.withdraw,
    amount,
  });

  account.balance -= amount;
  account.save();

  res.status(201).json({
    message: `${amount} has been deducted successfully from acount`,
    transaction,
  });
};

export const transferAmount = async (req, res, next) => {
  const { receiverAccountNumber, amount } = req.body;
  const account = await accountRepo.findOne({ userId: req.user._id });
  if (account.status === statusEnum.banned) {
    throw new AppError("user is banned from any transaction", 403);
  }
  if (amount < 0) {
    throw new AppError("amount must be positive", 400);
  }

  const receiverAccount = await accountRepo.findOne({
    accountNumber: receiverAccountNumber,
  });

  await transactionRepo.create({
    accountId: receiverAccount.userId,
    balanceBefore: receiverAccount.balance,
    balanceAfter: receiverAccount.balance + amount,
    transactionType: transactionTypeEnum.transfer,
    amount,
  });
  account.balance -= amount;
  account.save();
  receiverAccount.balance += amount;
  receiverAccount.save();
  res.status(201).json({ message: "transfer has been created successfully" });
};

export const getTransactionsSummary = async (req, res, next) => {
  const account = await accountRepo.findOne({ userId: req.user._id });
  const transactions = await transactionRepo.findAll({
    accountId: account.userId,
    $or: [{ transactionType: "deposit" }, { transactionType: "withdraw" }],
  });

  res.status(200).json(transactions);
};
