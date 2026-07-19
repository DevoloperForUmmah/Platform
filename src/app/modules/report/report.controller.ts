import type { Request, Response } from "express";
import { reportService } from "./report.service.js";

const createReport = async (req: Request, res: Response) => {
  try {
    const result = await reportService.createReportIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: "Report submitted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const getAllReports = async (req: Request, res: Response) => {
  try {
    const result = await reportService.getAllReportsFromDB();
    res.status(200).json({
      success: true,
      message: "Retrieved reports successfully",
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

export const reportController = {
  createReport,
  getAllReports,
};
