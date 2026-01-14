// routes/auth.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import auth from "../middleware/auth.js";
import transporter from "../config/email.js";


const router = express.Router();


// Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    // Generate token
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const user = new User({
      name,
      email,
      password: hashed,
      verificationToken,
    });

    await user.save();

    // ✅ Send verification email (place the snippet here)
    const verifyLink = `${process.env.FRONTEND_URL}/verify/${verificationToken}`;
    await transporter.sendMail({
      from: `"Marathi-Learn Application" <${process.env.SMTP_SENDER}>`, // must be your Brevo verified sender
      to: email,
      subject: "Verify your Marathi Learn account",
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;max-width:600px;margin:auto;border:1px solid #ddd;border-radius:8px;">
          <h2 style="color:#2b7a78;">Welcome to Marathi Learn, ${name}!</h2>
          <p style="font-size:16px;color:#333;">Thanks for signing up! Please verify your email to get started:</p>
          <a href="${verifyLink}" style="display:inline-block;padding:12px 20px;margin-top:20px;background:#2b7a78;color:#fff;text-decoration:none;border-radius:5px;font-weight:bold;">
            Verify My Account
          </a>
          <p style="margin-top:20px;font-size:14px;color:#777;">If you didn’t create this account, just ignore this email.</p>
        </div>
      `
    });

    res.json({ message: "Signup successful. Please verify your email." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Signup failed" });
  }
});

// Resend verification email
router.post("/resend-verification", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });
    if (user.isVerified) {
      return res.status(400).json({ error: "User already verified" });
    }

    // Generate a new token
    const verificationToken = crypto.randomBytes(32).toString("hex");
    user.verificationToken = verificationToken;
    await user.save();

    const verifyLink = `${process.env.FRONTEND_URL}/verify/${verificationToken}`;

    await transporter.sendMail({
      from: `"Marathi-Learn" <${process.env.SMTP_SENDER}>`,
      to: email,
      subject: "Resend: Verify your Marathi Learn account",
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;max-width:600px;margin:auto;border:1px solid #ddd;border-radius:8px;">
          <h2 style="color:#2b7a78;">Welcome back to Marathi Learn, ${user.name}!</h2>
          <p style="font-size:16px;color:#333;">It looks like you haven’t verified your account yet. Please confirm your email by clicking the button below:</p>
          <a href="${verifyLink}" style="display:inline-block;padding:12px 20px;margin-top:20px;background:#2b7a78;color:#fff;text-decoration:none;border-radius:5px;font-weight:bold;">
            Verify My Account
          </a>
          <p style="margin-top:20px;font-size:14px;color:#777;">If you didn’t request this, you can ignore this email.</p>
        </div>
      `,
    });

    res.json({ message: "Verification email resent successfully" });
  } catch (err) {
    console.error("Resend verification error:", err);
    res.status(500).json({ error: "Could not resend verification email" });
  }
});


// routes/auth.js
router.get("/verify/:token", async (req, res) => {
  try {
    const user = await User.findOne({ verificationToken: req.params.token });
    if (!user) return res.status(400).json({ error: "Invalid token" });

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    res.json({ message: "Email verified successfully! You can now log in." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Verification failed" });
  }
});

// Forgot password - send reset email
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ error: "User not found" });

    // Create token
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 1000 * 60 * 15; // valid 15 mins
    await user.save();

    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    await transporter.sendMail({
      from: `"Marathi-Learn Application" <${process.env.SMTP_SENDER}>`,
      to: email,
      subject: "Reset your Marathi Learn password",
      html: `
      <div style="font-family: Arial, sans-serif; background: #f9f9f9; padding: 20px;">
        <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <div style="background: #1d4ed8; padding: 20px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0;">Marathi-Learn</h1>
          </div>

          <!-- Body -->
          <div style="padding: 20px; color: #333;">
            <h2 style="margin-top: 0; color: #1d4ed8;">Reset Your Password</h2>
            <p>Hello ${user.name},</p>
            <p>We received a request to reset your password for your Marathi-Learn account. If you didn’t request this, you can safely ignore this email.</p>
            <p>Click the button below to set a new password. This link is valid for <strong>15 minutes</strong>:</p>
            
            <div style="text-align: center; margin: 20px 0;">
              <a href="${resetLink}" style="display: inline-block; padding: 12px 24px; background: #1d4ed8; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px;">
                Reset Password
              </a>
            </div>
            
            <p>If the button doesn’t work, copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #1d4ed8;">${resetLink}</p>
          </div>

          <!-- Footer -->
          <div style="background: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p>© ${new Date().getFullYear()} Marathi-Learn. All rights reserved.</p>
          </div>

        </div>
      </div>
      `,
    });
    
    res.json({ message: "Password reset email sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error sending reset email" });
  }
});
// Reset password - update DB
router.post("/reset-password/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) return res.status(400).json({ error: "Invalid or expired token" });

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();
    res.json({ message: "Password reset successful! You can now login." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Password reset failed" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { emailOrName, password } = req.body;

    const user = await User.findOne({
      $or: [{ email: emailOrName }, { name: emailOrName }],
    });
    if (!user) return res.status(400).json({ error: "User not found" });

    if (!user.isVerified) {
      return res.status(403).json({ error: "Please verify your email first" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password -verificationToken");
    res.json({
      message: "Welcome, authorized user!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        lessonsCompleted: user.lessonsCompleted,
        quizzesAttempted: user.quizzesAttempted,
        correctAnswers: user.correctAnswers,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch user profile" });
  }
});



export default router;
