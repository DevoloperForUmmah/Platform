export interface IPayment {
  supporter_email: string;
  supporter_name: string;
  credits_purchased: number;
  amount_paid: number;
  payment_system: string;
  transactionId: string;
  date?: Date;
}
