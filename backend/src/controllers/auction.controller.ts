import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";
import { AuctionCategory } from "../../generated/prisma/enums.js";
import {uploadToCloudinary} from "../utils/cloudinary.js";

const createAuction = asyncHandler(async (req, res) => {
    const { title, description, startingPrice, startTime, endTime, category } = req.body;

    if (!title?.trim() || !description?.trim() || !startingPrice || !startTime || !endTime || !category?.trim()) {
        throw new apiError(400, "All fields are required");
    }

    const images = req.files as Express.Multer.File[];

    if (!images || images.length < 4 || images.length > 6) {
        throw new apiError(400, "Auction must have between 4 and 6 images");
    }

    const price = Number(startingPrice);
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (!Number.isFinite(price) || price < 250 || price > 1000000) {
        throw new apiError(400, "Starting price must be between ₹250 and ₹10 lakh");
    }

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new apiError(400, "Invalid start or end time");
    }

    const now = Date.now();
    const duration = end.getTime() - start.getTime();

    if (start.getTime() < now + 60 * 60 * 1000) {
        throw new apiError(400, "Auction must be scheduled at least 1 hour in advance");
    }

    if (duration < 10 * 1000) {
        throw new apiError(400, "Auction duration must be at least 10 seconds");
    }

    if (duration > 23 * 60 * 60 * 1000) {
        throw new apiError(400, "Auction duration cannot exceed 23 hours");
    }

    if (!Object.values(AuctionCategory).includes(category)) {
        throw new apiError(400, "Invalid auction category");
    }

    const sellerId = (req as any).user.id;
});

export { createAuction };