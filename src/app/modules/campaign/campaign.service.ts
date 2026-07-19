import type { ICampaign } from "./campaign.interface.js";
import { CampaignModel } from "./campaign.model.js";
import { UserModel } from "../user/user.modle.js";
import { ContributionModel } from "../contribution/contribution.model.js";

const createCampaignIntoDB = async (payload: ICampaign) => {
  const result = await CampaignModel.create(payload);
  return result;
};

const getAllCampaignsFromDB = async (query: Record<string, any>) => {
  const filter: Record<string, any> = {
    status: "approved",
    deadline: { $gt: new Date() }, // deadline has not passed
  };

  // Search by title or category
  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: "i" } },
      { category: { $regex: query.search, $options: "i" } },
    ];
  }

  if (query.category) {
    filter.category = query.category;
  }

  const result = await CampaignModel.find(filter).sort({ createdAt: -1 });
  return result;
};

const getCreatorCampaignsFromDB = async (creatorId: string) => {
  // Sort in descending order of deadline
  const result = await CampaignModel.find({
    "creatorInfo.userId": creatorId,
  }).sort({ deadline: -1 });
  return result;
};

const getSingleCampaignFromDB = async (campaignId: string) => {
  const result = await CampaignModel.findById(campaignId);
  return result;
};

const deleteCampaignFromDB = async (campaignId: string, creatorId: string) => {
  // Verify campaign exists and belongs to this creator
  const campaign = await CampaignModel.findOne({
    _id: campaignId,
    "creatorInfo.userId": creatorId,
  });

  if (!campaign) {
    throw new Error("Campaign not found or unauthorized");
  }

  // Refund all approved Supporters of that campaign their Contribution credits
  const approvedContributions = await ContributionModel.find({
    campaign_id: campaignId,
    status: "approved",
  });

  for (const contribution of approvedContributions) {
    const supporter = await UserModel.findOne({ email: contribution.Supporter_email });
    if (supporter) {
      supporter.credits += contribution.Contribution_amount;
      await supporter.save();
    }
    // Update contribution status to rejected/refunded
    contribution.status = "rejected";
    await contribution.save();
  }

  // Delete the campaign
  const result = await CampaignModel.findByIdAndDelete(campaignId);
  return result;
};

const updateCampaignInDB = async (
  payload: Partial<ICampaign>,
  campaignId: string,
  creatorId: string,
) => {
  const result = await CampaignModel.findOneAndUpdate(
    { _id: campaignId, "creatorInfo.userId": creatorId },
    {
      $set: {
        title: payload.title,
        campaign_story: payload.campaign_story,
        reward_info: payload.reward_info,
        category: payload.category,
        funding_goal: payload.funding_goal,
        minimum_Contribution: payload.minimum_Contribution,
        deadline: payload.deadline,
        campaign_image_url: payload.campaign_image_url,
      },
    },
    { new: true, runValidators: true },
  );
  return result;
};

// Admin Services
const getAllCampaignsByAdminFromDB = async () => {
  const result = await CampaignModel.find().sort({ createdAt: -1 });
  return result;
};

const updateCampaignByAdminInDB = async (
  payload: Partial<ICampaign>,
  campaignId: string,
) => {
  const result = await CampaignModel.findByIdAndUpdate(
    campaignId,
    payload,
    { new: true, runValidators: true },
  );
  return result;
};

const deleteCampaignAdminFromDB = async (campaignId: string) => {
  // Refund supporters if campaign is deleted by admin
  const approvedContributions = await ContributionModel.find({
    campaign_id: campaignId,
    status: "approved",
  });

  for (const contribution of approvedContributions) {
    const supporter = await UserModel.findOne({ email: contribution.Supporter_email });
    if (supporter) {
      supporter.credits += contribution.Contribution_amount;
      await supporter.save();
    }
    contribution.status = "rejected";
    await contribution.save();
  }

  const result = await CampaignModel.findByIdAndDelete(campaignId);
  return result;
};

export const campaignService = {
  createCampaignIntoDB,
  getAllCampaignsFromDB,
  getCreatorCampaignsFromDB,
  getSingleCampaignFromDB,
  deleteCampaignFromDB,
  updateCampaignInDB,
  getAllCampaignsByAdminFromDB,
  updateCampaignByAdminInDB,
  deleteCampaignAdminFromDB,
};
