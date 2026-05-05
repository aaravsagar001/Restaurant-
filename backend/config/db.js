import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {
    if (isConnected) return;

    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not defined in environment variables");
    }

    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 10000,
            bufferCommands: false,
        });
        isConnected = true;
        console.log("DB Connected");
    } catch (error) {
        console.error("DB Connection Error:", error.message);
    }
};
