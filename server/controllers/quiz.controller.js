import Quiz from "../models/Quiz.js";

/**
 * ===============================
 * CREATE QUIZ (Teacher only)
 * POST /api/quizzes
 * ===============================
 */
export const createQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body;

    // 🔒 Basic validation
    if (!title || !questions || !Array.isArray(questions)) {
      return res.status(400).json({ message: "Invalid quiz data" });
    }

    // 🔒 Validate each question
    for (const q of questions) {
      if (
        !q.question ||
        !Array.isArray(q.options) ||
        q.options.length < 2 ||
        !q.correctAnswer
      ) {
        return res.status(400).json({
          message: "Each question must have text, options, and correctAnswer",
        });
      }
    }

    const quiz = await Quiz.create({
      title,
      description,
      questions,
      createdBy: req.user.id, // from auth middleware
    });

    res.status(201).json(quiz);
  } catch (error) {
    console.error("CREATE QUIZ ERROR:", error);
    res.status(500).json({ message: "Server error while creating quiz" });
  }
};

/**
 * =====================================
 * GET ALL QUIZZES (Students)
 * GET /api/quizzes
 * =====================================
 * IMPORTANT:
 * - correctAnswer MUST NOT be sent
 */
export const getAllQuizzesForStudents = async (req, res) => {
  try {
    const quizzes = await Quiz.find().select(
      "-questions.correctAnswer"
    );

    res.json(quizzes);
  } catch (error) {
    console.error("FETCH QUIZZES ERROR:", error);
    res.status(500).json({ message: "Failed to fetch quizzes" });
  }
};

/**
 * =====================================
 * GET SINGLE QUIZ (Student attempts)
 * GET /api/quizzes/:id
 * =====================================
 */
export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).select(
      "-questions.correctAnswer"
    );

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json(quiz);
  } catch (error) {
    console.error("GET QUIZ ERROR:", error);
    res.status(500).json({ message: "Error fetching quiz" });
  }
};
