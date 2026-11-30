import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

const getCloudinary = () => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });

    return cloudinary;
};

const uploadToCloudinary = async (localFilePath: string | undefined) => {
    try {
        if (!localFilePath) return null;

        const response = await getCloudinary().uploader.upload(localFilePath, {
            resource_type: "auto"
        });

        fs.unlinkSync(localFilePath);

        return response;

    } catch (error) {
        console.error("Cloudinary upload error:", error);

        if (localFilePath && fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }

        return null;
    }
};

const deleteFromCloudinary = async (publicId: string | null | undefined) => {
    try {
        if (!publicId) return null;

        return await getCloudinary().uploader.destroy(publicId, {
            resource_type: "image"
        });

    } catch (error) {
        console.error("Cloudinary deletion error:", error);
        return null;
    }
};

export { deleteFromCloudinary, uploadToCloudinary };