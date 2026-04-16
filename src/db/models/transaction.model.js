import mongoose, { Schema, Types } from "mongoose";
import { transactionTypeEnum } from "../../common/enums/user.enum.js";

const transactionSchema = new Schema(
  {
    accountId: {
      type: Types.ObjectId,
      ref: "bankAccount",
    },
    amount: {
      type: Number,
      required: true,
    },
    balanceBefore: {
      type: Number,
      required: true,
    },
    balanceAfter: {
      type: Number,
      required: true,
    },
    transactionType: {
      type: String,
      enum: Object.values(transactionTypeEnum),
    },
  },
  {
    timestamps: true,
  },
);

export const transactionModel =
  mongoose.models.transaction ||
  mongoose.model("transaction", transactionSchema);
