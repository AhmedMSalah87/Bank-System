import { DatabaseRepository } from "../../db/db.repository.js";
import { userModel } from "../../db/models/user.model.js";
import { randomUUID } from "node:crypto";
import { hashValue, matchValue } from "../../common/utils/security/hash.js";
import jwt from "jsonwebtoken";
import { generateOTP } from "../../common/utils/generateOTP.js";
import {
  AuthError,
  NotFoundError,
  DuplicateEntryError,
  ValidationError,
} from "../../errors/appErrors.js";

import { getToken } from "../../common/utils/getToken.js";
import { accountRepo } from "../bankAccount/bankAccount.service.js";

export const userRepo = new DatabaseRepository(userModel);

export const createUser = async (req, res, next) => {
  const { firstName, lastName, email, password } = req.body;
  const userId = req.userId;

  const existingUser = await userRepo.findOne({ email });
  if (existingUser) {
    return next(new DuplicateEntryError(email));
  }
  const hashedPassword = await hashValue(password);
  await userRepo.create({
    _id: userId,
    firstName,
    lastName,
    email,
    password: hashedPassword,
  });

  await accountRepo.create({
    userId,
    accountNumber: randomUUID(),
    balance: 5000,
  });

  res.status(201).json({
    message: "User created successfully.",
  });
};

export const signIn = async (req, res, next) => {
  const { email, password } = req.body;

  const existingUser = await userRepo.findOne({
    email,
  });

  if (!existingUser) {
    return next(new NotFoundError("user"));
  }
  const isMatched = await matchValue(password, existingUser.password);

  if (!isMatched) {
    return next(new ValidationError("invalid password"));
  }

  const jwtid = randomUUID();

  const accessToken = jwt.sign(
    { id: existingUser._id },
    process.env.ACCESS_SECRET_KEY,
    { expiresIn: "15m", jwtid },
  );

  const refreshToken = jwt.sign(
    { id: existingUser._id },
    process.env.REFRESH_SECRET_KEY,
    { expiresIn: "30d", jwtid },
  );

  res.status(200).json({
    message: "user logged in successfully",
    accessToken,
    refreshToken,
  });
};
