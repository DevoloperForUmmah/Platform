import type { Request, Response } from "express";
import { withdrawalService } from "./withdrawal.service.js";
import { createNotification } from "../notification/notification.helper.js";

const createWithdrawal = async (req: Request, res: Response) => {
  try {
    const result = await withdrawalService.createWithdrawalRequestIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: "Withdrawal request submitted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const getWithdrawalHistory = async (req: Request, res: Response) => {
  const { email } = req.params;
  try {
    const result = await withdrawalService.getWithdrawalHistoryFromDB(email as string);
    res.status(200).json({
      success: true,
      message: "Retrieved withdrawal history successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const getAllWithdrawalsAdmin = async (req: Request, res: Response) => {
  try {
    const result = await withdrawalService.getAllWithdrawalsAdminFromDB();
    res.status(200).json({
      success: true,
      message: "Retrieved all withdrawal requests successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const approveWithdrawal = async (req: Request, res: Response) => {
  const { withdrawalId } = req.params;
  try {
    const result = await withdrawalService.approveWithdrawalRequestFromDB(withdrawalId as string);

    // Notify creator
    const message = `Your withdrawal request of ${result.withdrawal_credit} credits ($${result.withdrawal_amount}) was approved by Admin`;
    await createNotification(message, result.creator_email, "/dashboard/payment-history");

    res.status(200).json({
      success: true,
      message: "Withdrawal request approved and processed successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

export const withdrawalController = {
  createWithdrawal,
  getWithdrawalHistory,
  getAllWithdrawalsAdmin,
  approveWithdrawal,
};
