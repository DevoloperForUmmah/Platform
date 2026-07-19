import { Schema, model } from "mongoose";
import type { INotification } from "./notification.interface.js";

const NotificationSchema = new Schema<INotification>(
  {
    message: {
      type: String,
      required: true,
    },
    toEmail: {
      type: String,
      required: true,
      index: true,
    },
    actionRoute: {
      type: String,
      required: true,
    },
    time: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: "notification",
  },
);

export const NotificationModel = model<INotification>("Notification", NotificationSchema);
