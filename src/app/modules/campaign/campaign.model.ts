import mongoose, { Schema } from "mongoose";
import type { ICampaign, CreatorInfo } from "./campaign.interface.js";

const CreatorInfoSchema = new Schema<CreatorInfo>(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
  },
  { _id: false },
);

const CampaignSchema = new Schema<ICampaign>(
  {
    title: { type: String, required: true },
    campaign_story: { type: String, required: true },
    category: { type: String, required: true },
    funding_goal: { type: Number, required: true },
    minimum_Contribution: { type: Number, required: true },
    deadline: { type: Date, required: true },
    reward_info: { type: String, required: true },
    campaign_image_url: { type: String, required: true },
    creatorInfo: { type: CreatorInfoSchema, required: true },
    amount_raised: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export const CampaignModel = mongoose.model<ICampaign>("Campaign", CampaignSchema);
