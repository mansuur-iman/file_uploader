import { Router } from "express";
const folderRoute = Router();
import * as folderControllers from "../controllers/folderController.js";
import isLoggedIn from "../middlewear/auth.js";
import upload from "../middlewear/upload.js";

folderRoute.get("/", isLoggedIn, folderControllers.getFolders);
folderRoute.get("/:id", isLoggedIn, folderControllers.getFolder);
folderRoute.post("/", isLoggedIn, folderControllers.createFolder);
folderRoute.post("/:id/edit", isLoggedIn, folderControllers.updateFolder);
folderRoute.post("/:id/delete", isLoggedIn, folderControllers.deleteFolder);
folderRoute.post(
  "/:id/files",
  isLoggedIn,
  upload.single("file"),
  folderControllers.uploadFile,
);
folderRoute.post("/:id/share", isLoggedIn, folderControllers.createShareLink);

export default folderRoute;
