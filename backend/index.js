import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import fileUpload from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import chatRoutes from "./routes/chat.route.js";

// ROUTES
import userRoute from "./routes/user.route.js";
import courseRoute from "./routes/course.route.js";
import purchaseRoute from "./routes/purchase.route.js";

const app = express();
dotenv.config();

// ================= MIDDLEWARE =================
app.use(express.json());
app.use(cors());
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);
app.use("/api/chat", chatRoutes);

// ================= CLOUDINARY =================
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

// ================= ROUTES =================
app.use("/api/v1/course", courseRoute);
app.use("/api/v1/user", userRoute);
app.use("/api/v1/purchase", purchaseRoute);

// ================= DB =================
const port = process.env.PORT || 4001;
const DB_URI = process.env.MONGO_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log(" MongoDB connected");
  } catch (error) {
    console.log(" DB Error:", error.message);
    process.exit(1);
  }
};

await connectDB();

// ================= SERVER =================
app.listen(port, () => {
  console.log(` Server running on port ${port}`);
});