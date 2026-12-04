import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";

const adminMiddleware = asyncHandler(async (req, _res, next) => {

    const user = (req as any).user;

    if (!user || !user.isAdmin) {
        throw new apiError(403, "Access Denied. Admin Only");
    }

    next();
});

export default adminMiddleware;