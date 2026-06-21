import mongoose from "mongoose";
import { Purchase } from "../models/purchase.model.js";
import { Course } from "../models/course.model.js";


// BUY COURSE
export const buyCourse = async (req, res) => {
    const { courseId } = req.params;
    const { userId } = req.body;

    try {
        // Validate IDs
        if (!mongoose.Types.ObjectId.isValid(courseId) || 
            !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ error: "Invalid ID format" });
        }

        // Check course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        // Check if already purchased
        const existingPurchase = await Purchase.findOne({ userId, courseId });
        if (existingPurchase) {
            return res.status(400).json({ error: "Course already purchased" });
        }

        // Create purchase
        const purchase = await Purchase.create({
            userId,
            courseId
        });

        res.status(200).json({
            message: "Course purchased successfully",
            purchase
        });

    } catch (error) {
        console.log("Error in buyCourse:", error);
        res.status(500).json({ error: "Error buying course" });
    }
};



// GET ALL PURCHASES OF A USER
export const getPurchases = async (req, res) => {
    const { userId } = req.params;

    try {
        // Validate userId
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ error: "Invalid User ID" });
        }

        // Get purchases
        const purchased = await Purchase.find({ userId });

        // Handle empty case
        if (purchased.length === 0) {
            return res.status(200).json({
                message: "No purchases found",
                purchased: [],
                courses: []
            });
        }

        // Extract course IDs
        const courseIds = purchased.map(p => p.courseId);

        // Get course details
        const courses = await Course.find({
            _id: { $in: courseIds },
        });

        res.status(200).json({
            purchased,
            courses,
        });

    } catch (error) {
        console.log("Error in getPurchases:", error);
        res.status(500).json({ error: "Error fetching purchases" });
    }
};