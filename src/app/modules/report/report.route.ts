import { Router } from "express";
import { reportController } from "./report.controller.js";
import { verifyToken, verifyRole } from "../../middlewares/verify.js";

const router = Router();

router.post(
  "/reports", 
  verifyToken, 
  verifyRole(["supporter"]), 
  reportController.createReport
);

router.get(
  "/reports", 
  verifyToken, 
  verifyRole(["admin"]), 
  reportController.getAllReports
);

export const reportRoute = router;
