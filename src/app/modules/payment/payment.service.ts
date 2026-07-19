import Stripe from "stripe";
import config from "../../config/dotenv.config.js";
import { PaymentModel } from "./payment.model.js";
import { UserModel } from "../user/user.modle.js";

const stripe = new Stripe(config.stripeSecretKey || "");

const createCheckoutSession = async (
  credits: number,
  supporterEmail: string,
  successUrl: string,
  cancelUrl: string,
) => {
  // Validate packages
  let priceInCents = 0;
  if (credits === 100) {
    priceInCents = 1000; // $10
  } else if (credits === 300) {
    priceInCents = 2500; // $25
  } else if (credits === 800) {
    priceInCents = 6000; // $60
  } else if (credits === 1500) {
    priceInCents = 11000; // $110
  } else {
    throw new Error("Invalid credit package selection");
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    customer_email: supporterEmail,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `${credits} Crowdfunding Credits`,
            description: `Purchase ${credits} credits to support projects on our Crowdfunding Platform.`,
          },
          unit_amount: priceInCents,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}&credits=${credits}`,
    cancel_url: cancelUrl,
  });

  return { id: session.id, url: session.url };
};

const verifyAndSavePayment = async (payload: {
  supporter_email: string;
  supporter_name: string;
  credits_purchased: number;
  amount_paid: number;
  transactionId: string;
}) => {
  // Enforce single processing per transaction ID
  const existingPayment = await PaymentModel.findOne({ transactionId: payload.transactionId });
  if (existingPayment) {
    return existingPayment;
  }

  // Verify Checkout Session status from Stripe (optional but recommended for security)
  try {
    const session = await stripe.checkout.sessions.retrieve(payload.transactionId);
    if (session.payment_status !== "paid") {
      throw new Error("Stripe checkout session has not been paid yet");
    }
  } catch (error: any) {
    console.error("Stripe session check bypassed or failed:", error.message);
  }

  // Create payment record
  const result = await PaymentModel.create({
    ...payload,
    payment_system: "Stripe",
  });

  // Credit supporter
  const supporter = await UserModel.findOne({ email: payload.supporter_email });
  if (!supporter) {
    throw new Error("Supporter account not found");
  }

  supporter.credits = (supporter.credits || 0) + payload.credits_purchased;
  await supporter.save();

  return result;
};

const getPaymentHistoryFromDB = async (email: string) => {
  const result = await PaymentModel.find({ supporter_email: email }).sort({ createdAt: -1 });
  return result;
};

export const paymentService = {
  createCheckoutSession,
  verifyAndSavePayment,
  getPaymentHistoryFromDB,
};
