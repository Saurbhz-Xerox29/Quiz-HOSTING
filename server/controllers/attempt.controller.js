import Quiz from "../models/Quiz.js";
import Attempt from "../models/Attempt.js";

export const getMyAttempts = async (req, res) => {
  try {
    const attempts = await Attempt.find({
      student: req.user.id
    }).populate("quiz", "title description");

    res.json(attempts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch attempts" });
  }
};


export const submitAttempt = async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const studentId = req.user.id;

    if (!quizId || !answers || !answers.length) {
      return res.status(400).json({ message: "Invalid submission data" });
    }

    // Check quiz exists
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    // Prevent multiple attempts
    const existingAttempt = await Attempt.findOne({
      quiz: quizId,
      student: studentId,
    });

    if (existingAttempt) {
      return res.status(400).json({
        message: "You have already attempted this quiz",
      });
    }

    let score = 0;

    const evaluatedAnswers = answers.map((ans) => {
      const question = quiz.questions.id(ans.questionId);

      if (!question) {
        throw new Error("Invalid question ID");
      }

      const isCorrect = question.correctAnswer === ans.selectedOption;
      if (isCorrect) score += 1;

      return {
        questionId: ans.questionId,
        selectedOption: ans.selectedOption,
        isCorrect,
      };
    });

    const attempt = await Attempt.create({
      student: studentId,
      quiz: quizId,
      answers: evaluatedAnswers,
      score,
    });

    return res.status(201).json({
      message: "Quiz submitted successfully",
      score,
      totalQuestions: quiz.questions.length,
      attempt,
    });
  } catch (error) {
    console.error("ATTEMPT ERROR:", error.message);
    return res.status(500).json({ message: "Submission failed" });
  }
};
