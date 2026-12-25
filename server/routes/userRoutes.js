import express from "express";
import { registerUser, LoginUser} from "../controllers/userController.js";
import { getUserData } from "../controllers/userController.js";
import {protect} from "../middleware/auth.js";

const userRouter=express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", LoginUser);
userRouter.get("/data",protect,getUserData);

export default userRouter;