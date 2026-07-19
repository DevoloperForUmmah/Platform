import { Router } from "express";
import { userController } from "./user.controller.js";

const router = Router();

router.post("/users", userController.createUser);
router.patch("/users/me/:userId", userController.updateUser);
//admin
router.get("/users", userController.getAllUserByAdmin);
router.delete("/users/:userId", userController.deleteUserByAdmin);
router.patch("/users/:userId", userController.statusChangeUserByAdmin);

export const userRoute = router;
