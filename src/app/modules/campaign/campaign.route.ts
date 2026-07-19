import { Router } from "express";
import { campaignController } from "./campaign.controller.js";
import { verifyToken, verifyRole } from "../../middlewares/verify.js";

const router = Router();

router.post(
  "/campaigns", 
  verifyToken, 
  verifyRole(["creator"]), 
  campaignController.createCampaign
);

router.get("/campaigns", campaignController.getAllCampaigns);

router.get(
  "/campaigns/seller/:sellerId", 
  verifyToken, 
  verifyRole(["creator"]), 
  campaignController.getCreatorCampaigns
);

router.get("/campaigns/:campaignId", campaignController.getSingleCampaign);

router.delete(
  "/campaigns/:campaignId/:sellerId",
  verifyToken,
  verifyRole(["creator"]),
  campaignController.deleteCampaign,
);

router.patch(
  "/campaigns/:campaignId/:sellerId",
  verifyToken,
  verifyRole(["creator"]),
  campaignController.updateCampaign,
);

// Admin Routes
router.get(
  "/all/campaigns",
  verifyToken,
  verifyRole(["admin"]),
  campaignController.getAllCampaignsByAdmin,
);

router.patch(
  "/all/campaigns/:campaignId",
  verifyToken,
  verifyRole(["admin"]),
  campaignController.updateCampaignByAdmin,
);

router.delete(
  "/all/campaigns/:campaignId",
  verifyToken,
  verifyRole(["admin"]),
  campaignController.deleteCampaignByAdmin,
);

export const CampaignRoute = router;
