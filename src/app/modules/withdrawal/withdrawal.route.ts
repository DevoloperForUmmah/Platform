import { Router } from "express";
import { withdrawalController } from "./withdrawal.controller.js";
import { verifyToken, verifyRole } from "../../middlewares/verify.js";

const router = Router();

// Creator routes
router.post(
  "/withdrawals", 
  verifyToken, 
  verifyRole(["creator"]), 
  withdrawalController.createWithdrawal
);

router.get(
  "/withdrawals/history/:email", 
  verifyToken, 
  verifyRole(["creator"]), 
  withdrawalController.getWithdrawalHistory
);

// Admin routes
router.get(
  "/all/withdrawals", 
  verifyToken, 
  verifyRole(["admin"]), 
  withdrawalController.getAllWithdrawalsAdmin
);

router.patch(
  "/all/withdrawals/:withdrawalId", 
  verifyToken, 
  verifyRole(["admin"]), 
  withdrawalController.approveWithdrawal
);

export const withdrawalRoute = router;
