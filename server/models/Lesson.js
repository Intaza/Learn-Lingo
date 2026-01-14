// server/models/Lesson.js
import mongoose from "mongoose";

const LessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    level: { type: String, required: true }, // e.g., A1, A2, Basic, etc.
    items: [
      {
        mr: { type: String, required: true }, // Marathi word
        en: { type: String, required: true }, // English translation
        hi: { type: String }, // Hindi translation (optional)
        note: { type: String }, // optional cultural/usage note
      },
    ],
  },
  { timestamps: true }
);

const Lesson = mongoose.model("Lesson", LessonSchema);
export default Lesson;
