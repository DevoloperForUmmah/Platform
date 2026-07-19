import express, { type Application, type Response } from "express";
import cors from "cors";
import { userRoute } from "./app/modules/user/user.route.js";
import { CampaignRoute } from "./app/modules/campaign/campaign.route.js";
import { contributionRoute } from "./app/modules/contribution/contribution.route.js";
import { withdrawalRoute } from "./app/modules/withdrawal/withdrawal.route.js";
import { paymentRoute } from "./app/modules/payment/payment.route.js";
import { notificationRoute } from "./app/modules/notification/notification.route.js";
import { reportRoute } from "./app/modules/report/report.route.js";

const app: Application = express();
app.use(express.json());
app.use(cors());

app.get("/", (_, res: Response) => {
  res.send("Crowdfunding Platform Server Running!");
});

app.use("/api/v1", userRoute);
app.use("/api/v1", CampaignRoute);
app.use("/api/v1", contributionRoute);
app.use("/api/v1", withdrawalRoute);
app.use("/api/v1", paymentRoute);
app.use("/api/v1", notificationRoute);
app.use("/api/v1", reportRoute);

export default app;
