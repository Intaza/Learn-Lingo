// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String }, // unique token
  resetPasswordToken: { type: String }, // for forgot password
  resetPasswordExpires: { type: Date }, // expiry date for token

  // Progress tracking fields
  lessonsCompleted: { type: Number, default: 0 },
  quizzesAttempted: { type: Number, default: 0 },
  correctAnswers: { type: Number, default: 0 },
  totalAnswers: { type: Number, default: 0 },
  
  // ✅ Quiz history (new)
  quizHistory: [
    {
      quizId: String,
      takenAt: { type: Date, default: Date.now },
      correct: Number,
      total: Number,
      answers: [
        {
          question: String,
          selected: String,
          correct: String,
          isCorrect: Boolean,
        },
      ],
    },
  ],
});

export default mongoose.model("User", userSchema);
