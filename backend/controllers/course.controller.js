import { Course } from "../models/course.model.js";
import { Purchase } from "../models/purchase.model.js";
import { v2 as cloudinary } from "cloudinary";


// ✅ CREATE COURSE
export const createCourse = async (req, res) => {
    const { title, description, price } = req.body;

    try {
        if (!title || !description || !price) {
            return res.status(400).json({ errors: "All fields are required" });
        }

        if (!req.files || Object.keys(req.files).length === 0) {
            return res.status(400).json({ errors: "No file uploaded" });
        }

        const { image } = req.files;

        const cloud_response = await cloudinary.uploader.upload(image.tempFilePath);

        if (!cloud_response || cloud_response.error) {
            return res.status(400).json({ errors: "Error uploading file to cloudinary" });
        }

        const course = await Course.create({
            title,
            description,
            price,
            image: {
                public_id: cloud_response.public_id,
                url: cloud_response.secure_url,
            },
        });

        res.status(201).json({
            message: "Course created successfully",
            course,
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error creating course" });
    }
};


// ✅ GET ALL COURSES
export const getCourses = async (req, res) => {
    try {
        const courses = await Course.find({});
        res.status(200).json({ courses });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error fetching courses" });
    }
};


// ✅ GET SINGLE COURSE
export const courseDetails = async (req, res) => {
    const { courseId } = req.params;

    try {
        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        res.status(200).json({ course });

    } catch (error) {
        console.log("REAL ERROR:", err);
        return res.status(500).json({
    error: err.message
  });
    }
};


// ✅ BUY COURSE (UPDATED WITH USER + PURCHASE)
export const buyCourse = async (req, res) => {
    const { courseId } = req.params;
    const { userId } = req.body;   // 👈 IMPORTANT

    try {
        if (!userId) {
            return res.status(400).json({ error: "User ID is required" });
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        // Check if already purchased
        const existingPurchase = await Purchase.findOne({ userId, courseId });

        if (existingPurchase) {
            return res.status(400).json({ message: "Course already purchased" });
        }

        // Save purchase
        const purchase = await Purchase.create({ userId, courseId });

        res.status(200).json({
            message: "Course purchased successfully",
            purchase,
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error buying course" });
    }
};


// ✅ GET PURCHASED COURSES (FIXED)
export const purchases = async (req, res) => {
    const { userId } = req.params;

    try {
        if (!userId) {
            return res.status(400).json({ error: "User ID is required" });
        }

        // Get purchases of user
        const purchased = await Purchase.find({ userId });

        // Extract course IDs
        const purchasedCourseId = purchased.map(p => p.courseId);

        // Get course details
        const courseData = await Course.find({
            _id: { $in: purchasedCourseId },
        });

        res.status(200).json({
            purchased,
            courseData,
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error in purchases" });
    }
};