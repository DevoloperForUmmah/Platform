import type { NextFunction, Request, Response } from "express";
import { UserModel } from "../modules/user/user.modle.js";
import { SessionModel } from "../modules/session/session.model.js";

export const loger = (req: Request, res: Response, next: NextFunction) => {
  console.log("logger", req.params);
  next();
};

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).send({ message: "unauthorized" });
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).send({ message: "unauthorized" });
  }

  const getSession = await SessionModel.findOne({ token: token });
  if (!getSession) {
    return res.status(401).send({ message: "unauthorized" });
  }

  // Support both custom tokens (where session ID is user ID) and standard sessions (Better Auth uses userId)
  const userId = (getSession as any).userId || getSession._id;
  const user = await UserModel.findById(userId);
  if (!user) {
    return res.status(401).send({ message: "unauthorized" });
  }
  
  req.user = user;
  next();
};

export const verifyRole = (roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "unauthorized" });
    }
    const userRole = req.user.role?.toLowerCase();
    if (!roles.map((r) => r.toLowerCase()).includes(userRole)) {
      return res.status(403).json({ success: false, message: "forbidden" });
    }
    next();
  };
};