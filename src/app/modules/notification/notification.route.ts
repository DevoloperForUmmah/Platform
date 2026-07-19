import { Router } from "express";
import { notificationController } from "./notification.controller.js";
import { verifyToken } from "../../middlewares/verify.js";

const router = Router();

router.get("/notifications/:email", verifyToken, notificationController.getNotifications);

export const notificationRoute = router;
