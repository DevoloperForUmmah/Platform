export interface IWithdrawal {
  creator_email: string;
  creator_name: string;
  withdrawal_credit: number;
  withdrawal_amount: number; // calculated as withdrawal_credit / 20
  payment_system: string; // Stripe, Bkash, Nagad, etc.
  account_number: string;
  withdraw_date?: Date;
  status: "pending" | "approved";
}
