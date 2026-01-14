// server/routes/lessons.js
import express from "express";
import Lesson from "../models/Lesson.js";

const router = express.Router();

/**
 * @route   GET /api/lessons
 * @desc    Get all lessons (lightweight: title + level only)
 */
router.get("/", async (_req, res) => {
  try {
    const lessons = await Lesson.find({}, { title: 1, level: 1 }).sort({ createdAt: 1 });
    res.json(lessons);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch lessons" });
  }
});

/**
 * @route   GET /api/lessons/:id
 * @desc    Get full details of a single lesson
 */
router.get("/:id", async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ error: "Lesson not found" });
    res.json(lesson);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch lesson" });
  }
});

/**
 * @route   POST /api/lessons
 * @desc    Create a new lesson
 * @body    { title, level, items: [ { mr, en, hi?, note? } ] }
 */
router.post("/", async (req, res) => {
  try {
    const { title, level, items } = req.body;

    if (!title || !level || !items) {
      return res.status(400).json({ error: "Title, level, and items are required" });
    }

    const lesson = new Lesson({ title, level, items });
    await lesson.save();

    res.status(201).json(lesson);
  } catch (err) {
    res.status(500).json({ error: "Failed to create lesson" });
  }
});

export default router;
