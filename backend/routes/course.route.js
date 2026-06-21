import express from "express";
import {
    createCourse,
    getCourses,
    courseDetails,
    buyCourse,
    purchases
} from "../controllers/course.controller.js";

const router = express.Router();

router.post("/create", createCourse);
router.get("/courses", getCourses);
router.get("/:courseId", courseDetails);
router.post("/buy/:courseId", buyCourse);
router.get("/purchases/:userId", purchases);

export default router;