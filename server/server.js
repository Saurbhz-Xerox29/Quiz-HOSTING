import quizRoutes from "./routes/quiz.routes.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import attemptRoutes from "./routes/attempt.routes.js";

// ✅ ROUTE IMPORTS
import authRoutes from "./routes/auth.routes.js";
// (We will add quizRoutes & attemptRoutes in next phases)

// ---------------- CONFIG ----------------
dotenv.config();
connectDB();

// ---------------- APP INIT ----------------
const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(cors());              // Allow cross-origin requests
app.use(express.json());      // Parse JSON body (VERY IMPORTANT)
app.use("/api/quizzes", quizRoutes);


// ---------------- ROUTES ----------------
app.use("/api/auth", authRoutes);
app.use("/api/attempts", attemptRoutes);

// ---------------- HEALTH CHECK ----------------
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Quiz App Backend is running"
  });
});

// ---------------- GLOBAL ERROR HANDLER ----------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// ---------------- SERVER ----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
