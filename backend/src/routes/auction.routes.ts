import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import upload from "../utils/multer.js";

import {createAuction,uploadAuctionImage,updateAuction} from "../controllers/auction.controller.js";

const router = Router();

router.post("/", authMiddleware, createAuction);

router.post("/upload-images", authMiddleware, upload.single("image"), uploadAuctionImage);

router.patch("/:id", authMiddleware, updateAuction);

export default router;