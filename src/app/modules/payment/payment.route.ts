import { Router } from "express";
import { paymentController } from "./payment.controller.js";
import { verifyToken, verifyRole } from "../../middlewares/verify.js";

const router = Router();

router.post(
  "/payments/create-checkout-session",
  verifyToken,
  verifyRole(["supporter"]),
  paymentController.createStripeSession,
);

router.post(
  "/payments/verify-payment",
  verifyToken,
  verifyRole(["supporter"]),
  paymentController.verifyPayment,
);

router.get(
  "/payments/history/:email",
  verifyToken,
  paymentController.getPaymentHistory,
);

export const paymentRoute = router;
