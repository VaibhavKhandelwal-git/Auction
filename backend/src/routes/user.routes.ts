import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import upload from "../utils/multer.js";
import { updateProfilePic } from "../controllers/user.controller.js";

const router = Router();

router.put("/profile/picture",authMiddleware,upload.single("profilePicture"),updateProfilePic);

export default router;