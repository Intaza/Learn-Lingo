import express from "express";
import Quiz from "../models/Quiz.js";
import Lesson from "../models/Lesson.js";

const router = express.Router();

// ✅ GET all global quizzes (lessonId = null)
router.get("/", async (_req, res) => {
  const quizzes = await Quiz.find({ lessonId: null }, { title: 1 }).sort({ createdAt: 1 });
  res.json(quizzes);
});

// ✅ GET one quiz by ID
router.get("/:id", async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  res.json(quiz);
});

// ✅ GET all quizzes for a specific lesson
router.get("/lesson/:lessonId", async (req, res) => {
  const quizzes = await Quiz.find({ lessonId: req.params.lessonId }, { title: 1 });
  res.json(quizzes);
});

// Generate quiz for a given lesson dynamically
router.get("/lesson/:lessonId", async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.lessonId);
    if (!lesson) return res.status(404).json({ error: "Lesson not found" });

    // Build questions automatically
    const questions = lesson.items.map((it) => ({
      question: `What is the meaning of "${it.mr}"?`,
      options: shuffle([
        it.en,
        ...lesson.items
          .filter((x) => x.en !== it.en)
          .map((x) => x.en)
          .slice(0, 3), // pick 3 distractors
      ]),
      answer: it.en,
    }));

    res.json({
      title: `Quiz for ${lesson.title}`,
      questions,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate quiz" });
  }
});

// Simple shuffle helper
function shuffle(arr) {
  return arr
    .map((a) => ({ sort: Math.random(), value: a }))
    .sort((a, b) => a.sort - b.sort)
    .map((a) => a.value);
}
export default router;
