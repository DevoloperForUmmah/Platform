import { NotificationModel } from "./notification.model.js";

const getNotificationsByEmailFromDB = async (email: string) => {
  const result = await NotificationModel.find({ toEmail: email }).sort({ time: -1 });
  return result;
};

export const notificationService = {
  getNotificationsByEmailFromDB,
};
