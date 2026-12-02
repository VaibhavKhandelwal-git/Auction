
import asyncHandler from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import prisma from "../db/db.js";

interface DecodedToken {
    id: string;
}

const optJWT = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.accessToken

    if (!token) {
        return next();
    }

    let decodedToken: DecodedToken;

    try {
        decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as DecodedToken;
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return next();
        }

        throw error;
    }

    const userId = decodedToken.id;

    if (!userId) {
        return next();
    }

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            fullName: true,
            username: true,
            email: true,
            profilePicture: true
        }
    });

    if (user) {
        (req as any).user = user;
    }

    return next();
});

export default optJWT;
