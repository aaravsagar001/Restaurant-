import foodModel from "../models/foodModel.js";
import { cloudinary } from "../config/cloudinary.js";
import fs from "fs";

const isProduction = process.env.NODE_ENV === "production" &&
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_CLOUD_NAME !== "your_cloud_name";

// Add food item
const addFood = async (req, res) => {
    if (!req.file) {
        return res.json({ success: false, message: "Image is required" });
    }

    // Cloudinary gives full URL in req.file.path, local gives just filename
    const image = isProduction ? req.file.path : req.file.filename;

    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: Number(req.body.price),
        category: req.body.category,
        image: image
    });

    try {
        await food.save();
        res.json({ success: true, message: "Food Added" });
    } catch (error) {
        console.log("Add food error:", error.message);
        res.json({ success: false, message: "Error adding food item" });
    }
};

// List all food items
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods });
    } catch (error) {
        console.log("List food error:", error.message);
        res.json({ success: false, message: "Error fetching food list" });
    }
};

// Remove food item
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);
        if (!food) {
            return res.json({ success: false, message: "Food item not found" });
        }

        if (isProduction && food.image && food.image.includes("cloudinary.com")) {
            // Delete from Cloudinary
            const parts = food.image.split("/");
            const publicId = "food-delivery/" + parts[parts.length - 1].split(".")[0];
            await cloudinary.v2.uploader.destroy(publicId);
        } else {
            // Delete local file
            const imagePath = `uploads/${food.image}`;
            if (fs.existsSync(imagePath)) {
                fs.unlink(imagePath, (err) => {
                    if (err) console.log("Error deleting image:", err.message);
                });
            }
        }

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food Removed" });
    } catch (error) {
        console.log("Remove food error:", error.message);
        res.json({ success: false, message: "Error removing food item" });
    }
};

export { addFood, listFood, removeFood };
