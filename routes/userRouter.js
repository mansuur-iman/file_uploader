import { Router } from "express";
const userRoute = Router();
import * as userController from "../controllers/userController.js";

userRoute.get("/sign-up", userController.getSignupForm);
userRoute.post("/sign-up", userController.saveSignup);
userRoute.get("/login", userController.showLoginForm);
userRoute.post("/login", userController.saveUser);

export default userRoute;
