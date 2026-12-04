import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import optionalAuthMiddleware from "../middlewares/optional.middleware.js";
import upload from "../utils/multer.js";

import {
    createAuction,uploadAuctionImage,updateAuction,updateAuctionPrice,updateAuctionTiming,
    updateAuctionImages,deleteAuction,cancelAuction,getAuctionById,getAuctionBids,
    getAllAuctions,getMyAuctions,getMyWonAuctions,getMyParticipatedAuctions
} from "../controllers/auction.controller.js";

const router = Router();

// Public 
router.get("/", getAllAuctions);

// Optional auth
router.get("/:id", optionalAuthMiddleware, getAuctionById);
router.get("/:id/bids", optionalAuthMiddleware, getAuctionBids);

// Protected
router.get("/my", authMiddleware, getMyAuctions);
router.get("/my/won", authMiddleware, getMyWonAuctions);
router.get("/my/participated", authMiddleware, getMyParticipatedAuctions);

router.post("/", authMiddleware, createAuction);
router.post("/upload-images", authMiddleware, upload.single("image"), uploadAuctionImage);

router.patch("/:id", authMiddleware, updateAuction);
router.patch("/:id/price", authMiddleware, updateAuctionPrice);
router.patch("/:id/timing", authMiddleware, updateAuctionTiming);
router.patch("/:id/images", authMiddleware, updateAuctionImages);

router.patch("/:id/cancel", authMiddleware, cancelAuction);
router.delete("/:id", authMiddleware, deleteAuction);

export default router;