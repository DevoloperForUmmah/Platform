import 'dotenv/config'

const config = {
  port: process.env.PORT || "5000",
  prot: process.env.PORT || "5000", // backward compatibility for typo in server.ts
  mongoUri: process.env.MONGO_URI as string,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY as string,
};

export default config;