import type { Request, Response } from "express";
import { userService } from "./user.service.js";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: "created user successfully",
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

const updateUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    const result = await userService.userStatusChangeByAdminFromDB(
      userId as string,
      req.body,
    );
    res.status(200).json({
      success: true,
      message: "user updated successfully",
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

const getAllUserByAdmin = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUserAdminFromDB();
    res.status(200).json({
      success: true,
      message: "get all user successfully",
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

const deleteUserByAdmin = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    const result = await userService.deleteUserAdminFromDB(userId as string);
    res.status(200).json({
      success: true,
      message: "user delete successfully",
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

const statusChangeUserByAdmin = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    const result = await userService.userStatusChangeByAdminFromDB(
      userId as string,
      req.body,
    );
    res.status(200).json({
      success: true,
      message: "user updated successfully",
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

export const userController = {
  createUser,
  getAllUserByAdmin,
  deleteUserByAdmin,
  statusChangeUserByAdmin,
  updateUser,
};
