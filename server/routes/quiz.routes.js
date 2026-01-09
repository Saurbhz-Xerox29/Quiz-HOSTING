import express from "express";
import {
  createQuiz,
  getAllQuizzesForStudents,
  getQuizById,
} from "../controllers/quiz.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

const router = express.Router();

/**
 * Teacher creates quiz
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware("teacher"),
  createQuiz
);

/**
 * Student fetches all quizzes
 */
router.get(
  "/",
  authMiddleware,
  getAllQuizzesForStudents
);

/**
 * Student fetches single quiz
 */
router.get(
  "/:id",
  authMiddleware,
  getQuizById
);

export default router;
