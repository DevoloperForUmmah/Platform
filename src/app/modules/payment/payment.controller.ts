import type { Request, Response } from "express";
import { paymentService } from "./payment.service.js";

const createStripeSession = async (req: Request, res: Response) => {
  const { credits, supporterEmail, successUrl, cancelUrl } = req.body;
  try {
    const result = await paymentService.createCheckoutSession(
      Number(credits),
      supporterEmail as string,
      successUrl as string,
      cancelUrl as string,
    );
    res.status(200).json({
      success: true,
      message: "Stripe checkout session created successfully",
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

const verifyPayment = async (req: Request, res: Response) => {
  try {
    const result = await paymentService.verifyAndSavePayment(req.body);
    res.status(200).json({
      success: true,
      message: "Payment verified and credits updated successfully",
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

const getPaymentHistory = async (req: Request, res: Response) => {
  const { email } = req.params;
  try {
    const result = await paymentService.getPaymentHistoryFromDB(email as string);
    res.status(200).json({
      success: true,
      message: "Retrieved payment history successfully",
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

export const paymentController = {
  createStripeSession,
  verifyPayment,
  getPaymentHistory,
};
