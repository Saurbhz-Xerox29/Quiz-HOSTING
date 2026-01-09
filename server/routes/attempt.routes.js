import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";
import { getMyAttempts, submitAttempt } from "../controllers/attempt.controller.js";

const router = express.Router();

/**
 * Student → View own attempts
 */
router.get(
  "/my",
  authMiddleware,
  roleMiddleware("student"),
  getMyAttempts
);

/**
 * Student → Submit an attempt
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  submitAttempt
);

export default router;
