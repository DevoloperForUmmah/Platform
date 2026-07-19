import type { IUser } from "./user.interface.js";
import { UserModel } from "./user.modle.js";

const createUserIntoDB = async (payload: IUser) => {
  // Set default credits based on the registration role
  const role = payload.role?.toLowerCase();
  let credits = 0;
  if (role === "supporter") {
    credits = 50;
  } else if (role === "creator") {
    credits = 20;
  }
  
  const userData = {
    ...payload,
    credits,
  };

  const result = await UserModel.create(userData);
  return result;
};

const getAllUserAdminFromDB = async () => {
  const result = await UserModel.find().sort({ createdAt: -1 });
  return result;
};

const deleteUserAdminFromDB = async (userId: string) => {
  const result = await UserModel.findByIdAndDelete({ _id: userId });
  return result;
};

const userStatusChangeByAdminFromDB = async (
  userId: string,
  payload: Partial<IUser>,
) => {
  const result = await UserModel.findByIdAndUpdate({ _id: userId }, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

export const userService = {
  createUserIntoDB,
  getAllUserAdminFromDB,
  deleteUserAdminFromDB,
  userStatusChangeByAdminFromDB,
};
