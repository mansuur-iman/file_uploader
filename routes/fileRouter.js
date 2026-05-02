import { Router } from "express";
const fileRouter = Router();
import * as fileController from "../controllers/fileController.js";
import isLoggedIn from "../middlewear/auth.js";

fileRouter.get("/:id", isLoggedIn, fileController.getFile);
fileRouter.get("/:id/download", isLoggedIn, fileController.downloadFile);
fileRouter.post("/:id/delete", isLoggedIn, fileController.deleteFile);

export default fileRouter;
