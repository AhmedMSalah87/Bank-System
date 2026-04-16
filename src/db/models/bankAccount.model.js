import mongoose, { Schema, Types } from "mongoose";
import { statusEnum } from "../../common/enums/user.enum.js";

const bankAccountSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "user",
    },
    accountNumber: {
      type: String,
      required: true,
    },
    balance: {
      type: Number,
      required: true,
    },
    status: {
      enum: Object.values(statusEnum),
      type: String,
      default: statusEnum.active,
    },
  },
  { timestamps: true },
);

export const bankAccountModel =
  mongoose.models.bankAccount ||
  mongoose.model("bankAccount", bankAccountSchema);
