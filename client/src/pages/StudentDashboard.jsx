import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllQuizzes } from "../api/quiz.api";

export default function StudentDashboard() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    getAllQuizzes().then((res) => setQuizzes(res.data));
  }, []);

  return (
    <div>
      <h2>Available Quizzes</h2>

      {quizzes.length === 0 ? (
        <p className="muted">No quizzes available yet.</p>
      ) : (
        <div className="quiz-grid">
          {quizzes.map((q) => (
            <div key={q._id} className="quiz-card">
              <div>
                <h4>{q.title}</h4>
                {q.description ? (
                  <p className="muted">{q.description}</p>
                ) : null}
              </div>

              <Link className="primary-link" to={`/quiz/${q._id}`}>
                Start Quiz
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
