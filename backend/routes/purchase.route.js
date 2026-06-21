import express from "express";
import { buyCourse, getPurchases } from "../controllers/purchase.controller.js";

const router = express.Router();

router.post("/buy/:courseId", buyCourse);
router.get("/:userId", getPurchases);

export default router;