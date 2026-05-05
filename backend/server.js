import "dotenv/config";
import dns from "dns";

// Force Google DNS — fixes ISP DNS blocking for MongoDB + Stripe
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "token"],
    credentials: true
}));

// DB connection
connectDB();

// API endpoints
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

// Serve local uploaded images
app.use("/images", express.static("uploads"));

app.get("/", (req, res) => {
    res.send("API Working");
});

// Local dev server
const port = process.env.PORT || 4000;
if (process.env.NODE_ENV !== "production") {
    app.listen(port, () => {
        console.log(`Server started on http://localhost:${port}`);
    });
}

export default app;
