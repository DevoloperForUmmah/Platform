import type { Request, Response } from "express";
import { contributionService } from "./contribution.service.js";
import { createNotification } from "../notification/notification.helper.js";

const createContribution = async (req: Request, res: Response) => {
  try {
    const result = await contributionService.createContributionIntoDB(req.body);

    // Notify creator
    const message = `A new contribution of ${result.Contribution_amount} credits has been made to your campaign '${result.campaign_title}' by ${result.Supporter_name}`;
    await createNotification(message, result.creator_email, "/dashboard");

    res.status(201).json({
      success: true,
      message: "Contribution placed successfully",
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

const getBuyerContributions = async (req: Request, res: Response) => {
  const { buyerId } = req.params; // buyerId can be the buyer email or user id
  try {
    const result = await contributionService.getBuyerContributionsFromDB(
      buyerId as string,
      req.query,
    );
    res.status(200).json({
      success: true,
      message: "Retrieved buyer contributions successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const deleteSingleContribution = async (req: Request, res: Response) => {
  const { contributionId, buyerId } = req.params; // buyerId is buyer email
  try {
    const result = await contributionService.deleteSingleContributionFromDB(
      contributionId as string,
      buyerId as string,
    );
    res.status(200).json({
      success: true,
      message: "Cancelled and deleted contribution successfully",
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

const getSellerContributions = async (req: Request, res: Response) => {
  const { sellerId } = req.params; // sellerId is creator email
  try {
    const result = await contributionService.getSellerContributionsFromDB(
      sellerId as string,
    );
    res.status(200).json({
      success: true,
      message: "Retrieved seller contributions successfully",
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

const updateContributionStatus = async (req: Request, res: Response) => {
  const { contributionId, sellerId } = req.params; // sellerId is creator email
  try {
    const result = await contributionService.updateContributionStatusFromDB(
      contributionId as string,
      sellerId as string,
      req.body,
    );

    // Notify supporter
    let msg = "";
    if (req.body.status === "approved") {
      msg = `Your Contribution of ${result.Contribution_amount} credits to ${result.campaign_title} was approved by ${result.creator_name}`;
    } else if (req.body.status === "rejected") {
      msg = `Your Contribution of ${result.Contribution_amount} credits to ${result.campaign_title} was rejected by ${result.creator_name}`;
    }

    if (msg) {
      await createNotification(msg, result.Supporter_email, "/dashboard/Supporter-home");
    }

    res.status(200).json({
      success: true,
      message: `Contribution ${req.body.status} successfully`,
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

const getAllContributionsAdmin = async (req: Request, res: Response) => {
  try {
    const result = await contributionService.getAllContributionsAdminFromDB();
    res.status(200).json({
      success: true,
      message: "Retrieved all contributions successfully",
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

const deleteSingleContributionAdmin = async (req: Request, res: Response) => {
  const { contributionId } = req.params;
  try {
    const result = await contributionService.deleteSingleContributionAdminFromDB(
      contributionId as string,
    );
    res.status(200).json({
      success: true,
      message: "Deleted contribution successfully by admin",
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

export const contributionController = {
  createContribution,
  getBuyerContributions,
  deleteSingleContribution,
  getSellerContributions,
  updateContributionStatus,
  getAllContributionsAdmin,
  deleteSingleContributionAdmin,
};
