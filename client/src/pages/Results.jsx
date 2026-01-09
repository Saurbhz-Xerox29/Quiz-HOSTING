import { useEffect, useState } from "react";
import { getMyAttempts } from "../api/attempt.api";

export default function Results() {
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    getMyAttempts().then((res) => setAttempts(res.data));
  }, []);

  return (
    <div>
      <h2>My Results</h2>
      {attempts.map((a) => (
        <div key={a._id}>
          <p>{a.quiz?.title || "Quiz"}</p>
          <p>
            {a.score}/{a.answers?.length ?? 0}
          </p>
        </div>
      ))}
    </div>
  );
}
