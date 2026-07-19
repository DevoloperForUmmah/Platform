import { Router } from "express";
import { contributionController } from "./contribution.controller.js";
import { verifyToken, verifyRole } from "../../middlewares/verify.js";

const router = Router();

// Supporter routes
router.post(
  "/contributions", 
  verifyToken, 
  verifyRole(["supporter"]), 
  contributionController.createContribution
);

router.get(
  "/contributions/my-contributions/:buyerId", 
  verifyToken, 
  verifyRole(["supporter"]), 
  contributionController.getBuyerContributions
);

router.delete(
  "/contributions/my-contributions/:contributionId/:buyerId", 
  verifyToken, 
  verifyRole(["supporter"]), 
  contributionController.deleteSingleContribution
);

// Creator routes
router.get(
  "/contributions/seller-contributions/:sellerId", 
  verifyToken, 
  verifyRole(["creator"]), 
  contributionController.getSellerContributions
);

router.patch(
  "/contributions/seller-contributions/:contributionId/:sellerId", 
  verifyToken, 
  verifyRole(["creator"]), 
  contributionController.updateContributionStatus
);

// Admin routes
router.get(
  "/contributions", 
  verifyToken, 
  verifyRole(["admin"]), 
  contributionController.getAllContributionsAdmin
);

router.delete(
  "/contributions/:contributionId", 
  verifyToken, 
  verifyRole(["admin"]), 
  contributionController.deleteSingleContributionAdmin
);

export const contributionRoute = router;
