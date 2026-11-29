
import asyncHandler from "../utils/asyncHandler.js";
import prisma from "../db/db.js";
import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js";

const updateProfilePic = asyncHandler(async (req, res) => {
    const profilePic = req.file?.path;

    if (!profilePic) {
        throw new apiError(400, "Profile picture is required");
    }

    const cloudinaryFile = await uploadToCloudinary(profilePic);

    if (!cloudinaryFile) {
        throw new apiError(500, "Failed to upload profile picture");
    }

    const currentUser = (req as any).user;

    // Update the profile picture in PostgreSQL
    const user = await prisma.user.update({
        where: {
            id: currentUser.id
        },
        data: {
            profilePicture: cloudinaryFile.secure_url,
            cloudinaryPublicId: cloudinaryFile.public_id
        },
        omit: {
            password: true,
            refreshToken: true
        }
    });

    // Delete the old picture after successfully updating the database
    if (currentUser.cloudinaryPublicId) {
        await deleteFromCloudinary(currentUser.cloudinaryPublicId);
    }

    return res
        .status(200)
        .json(
            new apiResponse(
                200,
                user,
                "Profile picture updated successfully"
            )
        );
});