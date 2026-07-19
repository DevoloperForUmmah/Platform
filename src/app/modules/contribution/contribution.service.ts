import { ContributionModel } from "./contribution.model.js";
import { UserModel } from "../user/user.modle.js";
import { CampaignModel } from "../campaign/campaign.model.js";
import type { IContribution } from "./contribution.interface.js";

const createContributionIntoDB = async (payload: IContribution) => {
  // Enforce credit check
  const supporter = await UserModel.findOne({ email: payload.Supporter_email });
  if (!supporter) {
    throw new Error("Supporter account not found");
  }

  if (supporter.credits < payload.Contribution_amount) {
    throw new Error("Insufficient credits to make this contribution");
  }

  // Check campaign exists and is active/approved
  const campaign = await CampaignModel.findById(payload.campaign_id);
  if (!campaign) {
    throw new Error("Campaign not found");
  }
  if (campaign.status !== "approved") {
    throw new Error("Campaign is not approved for contributions");
  }
  if (new Date(campaign.deadline) <= new Date()) {
    throw new Error("Campaign deadline has already passed");
  }
  if (payload.Contribution_amount < campaign.minimum_Contribution) {
    throw new Error(`Minimum contribution is ${campaign.minimum_Contribution} credits`);
  }

  // Deduct credits from supporter
  supporter.credits -= payload.Contribution_amount;
  await supporter.save();

  // Create contribution
  const result = await ContributionModel.create(payload);
  return result;
};

const getBuyerContributionsFromDB = async (
  email: string,
  query: Record<string, any>,
) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { Supporter_email: email };
  const total = await ContributionModel.countDocuments(filter);
  const result = await ContributionModel.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return {
    data: result,
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
  };
};

const deleteSingleContributionFromDB = async (contributionId: string, email: string) => {
  const contribution = await ContributionModel.findOne({
    _id: contributionId,
    Supporter_email: email,
  });

  if (!contribution) {
    throw new Error("Contribution not found or unauthorized");
  }

  // If pending or approved, refund credits back to supporter
  if (contribution.status === "pending" || contribution.status === "approved") {
    const supporter = await UserModel.findOne({ email });
    if (supporter) {
      supporter.credits += contribution.Contribution_amount;
      await supporter.save();
    }

    if (contribution.status === "approved") {
      // Deduct from campaign amount_raised
      const campaign = await CampaignModel.findById(contribution.campaign_id);
      if (campaign) {
        campaign.amount_raised = Math.max(0, campaign.amount_raised - contribution.Contribution_amount);
        await campaign.save();
      }
    }
  }

  const result = await ContributionModel.findByIdAndDelete(contributionId);
  return result;
};

const getSellerContributionsFromDB = async (email: string) => {
  // Retrieves contributions for creator's campaigns
  const result = await ContributionModel.find({
    creator_email: email,
  }).sort({ createdAt: -1 });
  return result;
};

const updateContributionStatusFromDB = async (
  contributionId: string,
  creatorEmail: string,
  payload: { status: "approved" | "rejected" },
) => {
  const contribution = await ContributionModel.findOne({
    _id: contributionId,
    creator_email: creatorEmail,
  });

  if (!contribution) {
    throw new Error("Contribution not found or unauthorized");
  }

  if (contribution.status !== "pending") {
    throw new Error(`Contribution has already been ${contribution.status}`);
  }

  if (payload.status === "approved") {
    // Add to campaign raised amount
    const campaign = await CampaignModel.findById(contribution.campaign_id);
    if (!campaign) {
      throw new Error("Associated campaign not found");
    }
    campaign.amount_raised += contribution.Contribution_amount;
    await campaign.save();

    // Add to creator's credits balance for withdrawal
    const creator = await UserModel.findOne({ email: contribution.creator_email });
    if (creator) {
      creator.credits += contribution.Contribution_amount;
      await creator.save();
    }
  } else if (payload.status === "rejected") {
    // Refund credits to supporter
    const supporter = await UserModel.findOne({ email: contribution.Supporter_email });
    if (supporter) {
      supporter.credits += contribution.Contribution_amount;
      await supporter.save();
    }
  }

  contribution.status = payload.status;
  const result = await contribution.save();
  return result;
};

// Admin Services
const getAllContributionsAdminFromDB = async () => {
  const result = await ContributionModel.find().sort({ createdAt: -1 });
  return result;
};

const deleteSingleContributionAdminFromDB = async (contributionId: string) => {
  const contribution = await ContributionModel.findById(contributionId);
  if (!contribution) {
    throw new Error("Contribution not found");
  }

  // Refund if pending or approved
  if (contribution.status === "pending" || contribution.status === "approved") {
    const supporter = await UserModel.findOne({ email: contribution.Supporter_email });
    if (supporter) {
      supporter.credits += contribution.Contribution_amount;
      await supporter.save();
    }

    if (contribution.status === "approved") {
      const campaign = await CampaignModel.findById(contribution.campaign_id);
      if (campaign) {
        campaign.amount_raised = Math.max(0, campaign.amount_raised - contribution.Contribution_amount);
        await campaign.save();
      }
    }
  }

  const result = await ContributionModel.findByIdAndDelete(contributionId);
  return result;
};

export const contributionService = {
  createContributionIntoDB,
  getBuyerContributionsFromDB,
  deleteSingleContributionFromDB,
  getSellerContributionsFromDB,
  updateContributionStatusFromDB,
  getAllContributionsAdminFromDB,
  deleteSingleContributionAdminFromDB,
};
