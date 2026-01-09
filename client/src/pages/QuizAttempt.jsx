import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getQuizById } from "../api/quiz.api";
import { submitAttempt } from "../api/attempt.api";

export default function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [selectedByQuestionId, setSelectedByQuestionId] = useState({});

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    getQuizById(id)
      .then((res) => {
        if (cancelled) return;
        setQuiz(res.data);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Failed to load quiz");
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const totalQuestions = quiz?.questions?.length ?? 0;
  const answeredCount = useMemo(
    () => Object.keys(selectedByQuestionId).length,
    [selectedByQuestionId]
  );

  const handleSelect = (questionId, selectedOption) => {
    setSelectedByQuestionId((prev) => ({
      ...prev,
      [questionId]: selectedOption,
    }));
  };

  const handleSubmit = async () => {
    if (!quiz?._id) return;
    if (answeredCount !== totalQuestions) {
      setError("Please answer all questions before submitting");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const answers = quiz.questions.map((q) => ({
        questionId: q._id,
        selectedOption: selectedByQuestionId[q._id],
      }));

      await submitAttempt({
        quizId: quiz._id,
        answers,
      });

      navigate("/results", { replace: true });
    } catch (e) {
      const message =
        e?.response?.data?.message || "Failed to submit attempt";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="dashboard"><p>Loading quiz…</p></div>;
  if (!quiz) return <div className="dashboard"><p>{error || "Quiz not found"}</p></div>;

  return (
    <div className="dashboard">
      <header>
        <h2>{quiz.title}</h2>
        <button onClick={() => navigate("/dashboard")}>Back</button>
      </header>

      {quiz.description ? <p className="muted">{quiz.description}</p> : null}

      <div className="quiz-meta">
        <span>
          Answered {answeredCount}/{totalQuestions}
        </span>
      </div>

      {error ? <p className="error">{error}</p> : null}

      <div className="quiz-questions">
        {quiz.questions.map((q, idx) => (
          <div key={q._id} className="question-card">
            <h4>
              {idx + 1}. {q.question}
            </h4>

            <div className="options">
              {q.options.map((opt) => {
                const selected = selectedByQuestionId[q._id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    className={selected ? "option selected" : "option"}
                    onClick={() => handleSelect(q._id, opt)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="quiz-actions">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? "Submitting…" : "Submit Quiz"}
        </button>
      </div>
    </div>
  );
}
