import { NotificationModel } from "./notification.model.js";

export const createNotification = async (
  message: string,
  toEmail: string,
  actionRoute: string,
) => {
  try {
    await NotificationModel.create({
      message,
      toEmail,
      actionRoute,
      time: new Date(),
    });
  } catch (error) {
    console.error("Failed to create notification:", error);
  }
};
