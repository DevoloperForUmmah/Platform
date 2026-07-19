import type { Request, Response } from "express";
import { campaignService } from "./campaign.service.js";
import { createNotification } from "../notification/notification.helper.js";

const createCampaign = async (req: Request, res: Response) => {
  try {
    const result = await campaignService.createCampaignIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: "Created campaign successfully",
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

const getAllCampaigns = async (req: Request, res: Response) => {
  try {
    const result = await campaignService.getAllCampaignsFromDB(req.query);
    res.status(200).json({
      success: true,
      message: "Retrieved campaigns successfully",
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

const getCreatorCampaigns = async (req: Request, res: Response) => {
  const { sellerId } = req.params;
  try {
    const result = await campaignService.getCreatorCampaignsFromDB(sellerId as string);
    res.status(200).json({
      success: true,
      message: "Retrieved creator campaigns successfully",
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

const getSingleCampaign = async (req: Request, res: Response) => {
  const { campaignId } = req.params;
  try {
    const result = await campaignService.getSingleCampaignFromDB(campaignId as string);
    res.status(200).json({
      success: true,
      message: "Retrieved campaign details successfully",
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

const deleteCampaign = async (req: Request, res: Response) => {
  const { campaignId, sellerId } = req.params;
  try {
    const result = await campaignService.deleteCampaignFromDB(
      campaignId as string,
      sellerId as string,
    );
    res.status(200).json({
      success: true,
      message: "Deleted campaign successfully and refunded contributors",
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

const updateCampaign = async (req: Request, res: Response) => {
  const { campaignId, sellerId } = req.params;
  try {
    const result = await campaignService.updateCampaignInDB(
      req.body,
      campaignId as string,
      sellerId as string,
    );
    res.status(200).json({
      success: true,
      message: "Updated campaign successfully",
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

// Admin Controllers
const getAllCampaignsByAdmin = async (req: Request, res: Response) => {
  try {
    const result = await campaignService.getAllCampaignsByAdminFromDB();
    res.status(200).json({
      success: true,
      message: "Retrieved all campaigns for admin successfully",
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

const updateCampaignByAdmin = async (req: Request, res: Response) => {
  const { campaignId } = req.params;
  try {
    const originalCampaign = await campaignService.getSingleCampaignFromDB(campaignId as string);
    const result = await campaignService.updateCampaignByAdminInDB(
      req.body,
      campaignId as string,
    );

    if (result && originalCampaign && req.body.status && req.body.status !== originalCampaign.status) {
      const creatorEmail = result.creatorInfo.email;
      const campaignTitle = result.title;
      const status = req.body.status;

      let msg = "";
      if (status === "approved") {
        msg = `Your campaign '${campaignTitle}' has been approved by the Admin`;
      } else if (status === "rejected") {
        msg = `Your campaign '${campaignTitle}' has been rejected by the Admin`;
      }

      if (msg) {
        await createNotification(msg, creatorEmail, "/dashboard/my-campaigns");
      }
    }

    res.status(200).json({
      success: true,
      message: "Admin updated campaign successfully",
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

const deleteCampaignByAdmin = async (req: Request, res: Response) => {
  const { campaignId } = req.params;
  try {
    const result = await campaignService.deleteCampaignAdminFromDB(campaignId as string);
    res.status(200).json({
      success: true,
      message: "Admin deleted campaign successfully",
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

export const campaignController = {
  createCampaign,
  getAllCampaigns,
  getCreatorCampaigns,
  getSingleCampaign,
  deleteCampaign,
  updateCampaign,
  getAllCampaignsByAdmin,
  updateCampaignByAdmin,
  deleteCampaignByAdmin,
};
