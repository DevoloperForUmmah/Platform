import { Schema, model } from "mongoose";
import type { IWithdrawal } from "./withdrawal.interface.js";

const WithdrawalSchema = new Schema<IWithdrawal>(
  {
    creator_email: {
      type: String,
      required: true,
      index: true,
    },
    creator_name: {
      type: String,
      required: true,
    },
    withdrawal_credit: {
      type: Number,
      required: true,
    },
    withdrawal_amount: {
      type: Number,
      required: true,
    },
    payment_system: {
      type: String,
      required: true,
    },
    account_number: {
      type: String,
      required: true,
    },
    withdraw_date: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },
  },
  {
    timestamps: true,
    collection: "withdrawal",
  },
);

export const WithdrawalModel = model<IWithdrawal>("Withdrawal", WithdrawalSchema);
