// routes/progress.js
import express from "express";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// ✅ Mark a lesson as completed
router.post("/lesson-complete", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.lessonsCompleted += 1;
    await user.save();

    const progress = {
      lessonsCompleted: user.lessonsCompleted,
      quizzesAttempted: user.quizzesAttempted,
      correctAnswers: user.correctAnswers,
      accuracy:
        user.totalAnswers > 0
          ? ((user.correctAnswers / user.totalAnswers) * 100).toFixed(1)
          : 0,
    };

    res.json({ message: "Lesson progress updated", progress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update lesson progress" });
  }
});
// ✅ Save quiz result and update progress 
router.post("/quiz-result", auth, async (req, res) => {
  try {
    const { quizId, answers } = req.body;

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: "Invalid quiz data" });
    }

    const correct = answers.filter((a) => a.isCorrect).length;
    const total = answers.length;

    const user = await User.findById(req.user.id);

    user.quizzesAttempted += 1;
    user.correctAnswers += correct;
    user.totalAnswers += total;

    user.quizHistory.push({
      quizId,
      correct,
      total,
      answers,
      takenAt: new Date(),
    });

    await user.save();

    const progress = {
      lessonsCompleted: user.lessonsCompleted,
      quizzesAttempted: user.quizzesAttempted,
      correctAnswers: user.correctAnswers,
      totalAnswers: user.totalAnswers, // include this
      accuracy:
        user.totalAnswers > 0
          ? ((user.correctAnswers / user.totalAnswers) * 100).toFixed(1)
          : 0,
    };

    res.json({
      message: "Quiz result saved",
      progress,
      quizFeedback: { correct, total, answers },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save quiz result" });
  }
});


// ✅ Get current user's progress
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const progress = {
      lessonsCompleted: user.lessonsCompleted,
      quizzesAttempted: user.quizzesAttempted,
      correctAnswers: user.correctAnswers,
      totalAnswers: user.totalAnswers,
      accuracy:
        user.totalAnswers > 0
          ? ((user.correctAnswers / user.totalAnswers) * 100).toFixed(1)
          : 0,
    };

    // 👇 send quizHistory as well
    res.json({ progress, quizHistory: user.quizHistory });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});



export default router;
