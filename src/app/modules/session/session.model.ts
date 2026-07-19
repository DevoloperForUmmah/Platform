import mongoose from "mongoose";

const SessionSchema = new mongoose.Schema(
  {},
  {
    strict: false,
    collection: "session",
  },
);

export const SessionModel = mongoose.model("session", SessionSchema);
