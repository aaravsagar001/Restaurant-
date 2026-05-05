import cloudinary from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import path from "path";
import fs from "fs";

const isProduction = process.env.NODE_ENV === "production" &&
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_CLOUD_NAME !== "your_cloud_name";

let upload;

if (isProduction) {
    // --- PRODUCTION: Use Cloudinary ---
    cloudinary.v2.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });

    const cloudStorage = new CloudinaryStorage({
        cloudinary: cloudinary.v2,
        params: {
            folder: "food-delivery",
            allowed_formats: ["jpg", "jpeg", "png", "webp"],
            transformation: [{ width: 500, height: 500, crop: "fill" }]
        }
    });

    upload = multer({ storage: cloudStorage });
    console.log("Image storage: Cloudinary");

} else {
    // --- LOCAL: Use local disk storage ---
    const uploadsDir = "uploads";
    if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir);
    }

    const localStorage = multer.diskStorage({
        destination: uploadsDir,
        filename: (req, file, cb) => {
            cb(null, `${Date.now()}${file.originalname}`);
        }
    });

    upload = multer({ storage: localStorage });
    console.log("Image storage: Local (uploads folder)");
}

export { upload, cloudinary };
