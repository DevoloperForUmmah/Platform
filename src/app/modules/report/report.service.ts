import { ReportModel } from "./report.model.js";
import type { IReport } from "./report.interface.js";

const createReportIntoDB = async (payload: IReport) => {
  const result = await ReportModel.create(payload);
  return result;
};

const getAllReportsFromDB = async () => {
  const result = await ReportModel.find().sort({ createdAt: -1 });
  return result;
};

export const reportService = {
  createReportIntoDB,
  getAllReportsFromDB,
};
