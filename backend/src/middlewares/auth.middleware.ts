import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";
import prisma from "../db/db.js";


interface DecodedToken {
    id: string;
    username: string;
    email: string;
}

const authMiddleware = asyncHandler(async (req, _res, next) => {
    const token = req.cookies?.accessToken;

    if (!token) {
        throw new apiError(401, "Unauthorized Request");
    }

    const decodedToken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET!) as DecodedToken;

    const user = await prisma.user.findUnique({
        where: {
            id: decodedToken.id
        },
        omit: {
            password: true,
            refreshToken: true
        }
    });

    if (!user) {
        throw new apiError(401, "Invalid Access Token");
    }

    (req as any).user = user;
    next();
});

export default authMiddleware;