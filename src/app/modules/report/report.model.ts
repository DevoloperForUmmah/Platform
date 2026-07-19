import { Schema, model } from "mongoose";
import type { IReport } from "./report.interface.js";

const ReportSchema = new Schema<IReport>(
  {
    reporterName: {
      type: String,
      required: true,
    },
    reporterEmail: {
      type: String,
      required: true,
    },
    campaignId: {
      type: String,
      required: true,
    },
    campaignTitle: {
      type: String,
      required: true,
    },
    reason: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: "report",
  },
);

export const ReportModel = model<IReport>("Report", ReportSchema);
