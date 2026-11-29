import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";
import prisma from "../db/db.js";

interface DecodedToken {
    id: string;
}

const refreshMiddleware = asyncHandler(async (req, _res, next) => {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
        throw new apiError(401, "Refresh token missing");
    }

    let decoded: DecodedToken;

    try {
        decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET!
        ) as DecodedToken;
    } catch {
        throw new apiError(401, "Invalid refresh token");
    }

    const user = await prisma.user.findUnique({
        where: {
            id: decoded.id
        },
        omit: {
            password: true
        }
    });

    if (!user || user.refreshToken !== refreshToken) {
        throw new apiError(401, "Invalid refresh token");
    }

    (req as any).user = user;

    next();
});

export default refreshMiddleware;