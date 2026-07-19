import type { Request, Response } from "express";
import { notificationService } from "./notification.service.js";

const getNotifications = async (req: Request, res: Response) => {
  try {
    const { email } = req.params;
    const result = await notificationService.getNotificationsByEmailFromDB(email as string);
    res.status(200).json({
      success: true,
      message: "Notifications retrieved successfully",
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

export const notificationController = {
  getNotifications,
};
