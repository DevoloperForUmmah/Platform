export interface IContribution {
  campaign_id: string;
  campaign_title: string;
  Contribution_amount: number;
  Supporter_email: string;
  Supporter_name: string;
  creator_name: string;
  creator_email: string;
  current_date?: Date;
  status: "pending" | "approved" | "rejected";
}
