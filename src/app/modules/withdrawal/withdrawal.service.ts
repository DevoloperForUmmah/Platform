import { WithdrawalModel } from "./withdrawal.model.js";
import { UserModel } from "../user/user.modle.js";
import type { IWithdrawal } from "./withdrawal.interface.js";

const createWithdrawalRequestIntoDB = async (payload: IWithdrawal) => {
  const creator = await UserModel.findOne({ email: payload.creator_email });
  if (!creator) {
    throw new Error("Creator account not found");
  }

  if (payload.withdrawal_credit < 200) {
    throw new Error("Minimum withdrawal amount is 200 credits ($10)");
  }

  if (creator.credits < payload.withdrawal_credit) {
    throw new Error("Insufficient credits for this withdrawal");
  }

  // Double check math: 20 credits = 1 dollar
  const calculatedAmount = payload.withdrawal_credit / 20;

  const withdrawalData = {
    ...payload,
    withdrawal_amount: calculatedAmount,
    status: "pending" as const,
  };

  const result = await WithdrawalModel.create(withdrawalData);
  return result;
};

const getWithdrawalHistoryFromDB = async (email: string) => {
  const result = await WithdrawalModel.find({ creator_email: email }).sort({ createdAt: -1 });
  return result;
};

const getAllWithdrawalsAdminFromDB = async () => {
  const result = await WithdrawalModel.find().sort({ createdAt: -1 });
  return result;
};

const approveWithdrawalRequestFromDB = async (withdrawalId: string) => {
  const withdrawal = await WithdrawalModel.findById(withdrawalId);
  if (!withdrawal) {
    throw new Error("Withdrawal request not found");
  }

  if (withdrawal.status !== "pending") {
    throw new Error("Withdrawal request is already processed");
  }

  // Deduct credits from creator
  const creator = await UserModel.findOne({ email: withdrawal.creator_email });
  if (!creator) {
    throw new Error("Creator not found");
  }

  if (creator.credits < withdrawal.withdrawal_credit) {
    throw new Error("Creator has insufficient credits to fulfill this approved request");
  }

  creator.credits -= withdrawal.withdrawal_credit;
  await creator.save();

  withdrawal.status = "approved";
  const result = await withdrawal.save();
  return result;
};

export const withdrawalService = {
  createWithdrawalRequestIntoDB,
  getWithdrawalHistoryFromDB,
  getAllWithdrawalsAdminFromDB,
  approveWithdrawalRequestFromDB,
};
