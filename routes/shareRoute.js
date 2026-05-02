import { Router } from "express";
export const shareRoute = Router();
import { getSharedLink } from "../controllers/folderController.js";

shareRoute.get("/:token", getSharedLink);
