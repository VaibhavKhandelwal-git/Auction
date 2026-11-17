
import type { RequestHandler } from "express";
import apiError from "./apiError.js";

const asyncHandler = (fn: RequestHandler): RequestHandler => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        } catch (error: unknown) {
            if (error instanceof apiError) {
                return res.status(error.statusCode).json({
                    success: false,
                    message: error.message
                });
            }

            return res.status(500).json({
                success: false,
                message: "Internal Server Error"
            });
        }
    };
};

export default asyncHandler;
