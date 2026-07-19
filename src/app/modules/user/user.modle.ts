import { Schema, model } from "mongoose";
import type { IUser } from "./user.interface.js";

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    image: {
      type: String,
    },

    role: {
      type: String,
      enum: ["supporter", "creator", "admin"],
      default: "supporter",
    },

    phone: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },

    credits: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: "user",
  },
);

export const UserModel = model<IUser>("User", UserSchema);
