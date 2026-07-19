import { Schema, model } from "mongoose";
import type { IContribution } from "./contribution.interface.js";

const ContributionSchema = new Schema<IContribution>(
  {
    campaign_id: {
      type: String,
      required: true,
    },
    campaign_title: {
      type: String,
      required: true,
    },
    Contribution_amount: {
      type: Number,
      required: true,
    },
    Supporter_email: {
      type: String,
      required: true,
      index: true,
    },
    Supporter_name: {
      type: String,
      required: true,
    },
    creator_name: {
      type: String,
      required: true,
    },
    creator_email: {
      type: String,
      required: true,
      index: true,
    },
    current_date: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
    collection: "contribution",
  },
);

export const ContributionModel = model<IContribution>("Contribution", ContributionSchema);
