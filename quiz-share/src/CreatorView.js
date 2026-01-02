import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

function CreatorView() {
  const { quizId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    // 1️⃣ Fetch quiz (for questions length)
    supabase
      .from("quizzes")
      .select("*")
      .eq("id", quizId)
      .single()
      .then(({ data }) => setQuiz(data));

    // 2️⃣ Fetch attempts
    supabase
      .from("attempts")
      .select("*")
      .eq("quiz_id", quizId)
      .then(({ data }) => setAttempts(data || []));
  }, [quizId]);

  if (!quiz) return <p>Loading quiz...</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto" }}>
      <h2>Friend Attempts for {quiz.creator_name}'s Quiz</h2>

      {attempts.length === 0 && <p>No attempts yet.</p>}

      {attempts.map((a) => (
        <div
          key={a.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "6px"
          }}
        >
          <h4>Player: {a.player_name}</h4>

          <p>
            Score: <strong>{a.score}</strong> / {quiz.questions.length}
          </p>

          {/* View answers */}
          <details>
            <summary>View Answers</summary>

            {quiz.questions.map((q, i) => (
              <div key={i} style={{ marginTop: "10px" }}>
                <p><strong>Q{i + 1}:</strong> {q.question}</p>
                <p>Your Answer: {a.answers[i] || "Not Answered"}</p>
                <p>Correct Answer: {q.answer}</p>
              </div>
            ))}
          </details>
        </div>
      ))}
    </div>
  );
}

export default CreatorView;
