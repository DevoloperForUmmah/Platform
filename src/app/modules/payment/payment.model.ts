import { Schema, model } from "mongoose";
import type { IPayment } from "./payment.interface.js";

const PaymentSchema = new Schema<IPayment>(
  {
    supporter_email: {
      type: String,
      required: true,
      index: true,
    },
    supporter_name: {
      type: String,
      required: true,
    },
    credits_purchased: {
      type: Number,
      required: true,
    },
    amount_paid: {
      type: Number,
      required: true,
    },
    payment_system: {
      type: String,
      default: "Stripe",
    },
    transactionId: {
      type: String,
      required: true,
      unique: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: "payment",
  },
);

export const PaymentModel = model<IPayment>("Payment", PaymentSchema);
