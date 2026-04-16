import mongoose, { Schema, Types } from "mongoose";

const beneficiarySchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "user",
    },
    accountNumber: {
      type: Number,
      required: true,
    },
    bankName: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const beneficiaryModel =
  mongoose.models.beneficiary ||
  mongoose.model("beneficiary", beneficiarySchema);
