export interface CreatorInfo {
  userId: string;
  name: string;
  email: string;
}

export interface ICampaign {
  title: string;
  campaign_story: string;
  category: string;
  funding_goal: number;
  minimum_Contribution: number;
  deadline: Date;
  reward_info: string;
  campaign_image_url: string;
  creatorInfo: CreatorInfo;
  amount_raised: number;
  status: "pending" | "approved" | "rejected";
}
