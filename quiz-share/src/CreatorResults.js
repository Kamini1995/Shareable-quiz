import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

function CreatorResults() {
  const { quizId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    // 1️⃣ Fetch quiz (for question length)
    supabase
      .from("quizzes")
      .select("*")
      .eq("id", quizId)
      .single()
      .then(({ data }) => setQuiz(data));

    // 2️⃣ Fetch all attempts
    supabase
      .from("attempts")
      .select("*")
      .eq("quiz_id", quizId)
      .then(({ data }) => setAttempts(data || []));
  }, [quizId]);

  if (!quiz) {
    return <p>Loading quiz details...</p>;
  }

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto" }}>
      <h2>Friend Attempts</h2>
      <h3>
        Quiz created by <strong>{quiz.creator_name}</strong>
      </h3>

      {attempts.length === 0 && <p>No attempts yet.</p>}

      {attempts.map((a) => (
        <div
          key={a.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginTop: "15px",
            borderRadius: "6px"
          }}
        >
          <h4>Player: {a.player_name}</h4>

          <p>
            Score:{" "}
            <strong>
              {a.score} / {quiz.questions.length}
            </strong>
          </p>

          {/* Optional: View answers */}
          <button
  onClick={() =>
    window.open(`/creator/answers/${a.id}`, "_blank")
  }
>
  View Answers
</button>
        
          {/* <details>
  <summary>View Answers</summary>

  {quiz.questions.map((q, index) => {
    const userAnswer = a.answers?.[index];
    const isCorrect = userAnswer === q.answer;

    return (
      <div
        key={index}
        style={{
          marginTop: "10px",
          padding: "10px",
          borderRadius: "5px",
          backgroundColor: userAnswer
            ? isCorrect
              ? "#d4edda" // green
              : "#f8d7da" // red
            : "#f1f1f1" // not answered
        }}
      >
        <p><strong>Q{index + 1}:</strong> {q.question}</p>

        <p>
          Your Answer:{" "}
          <strong>
            {userAnswer || "Not Answered"}
          </strong>
        </p>

        <p>
          Correct Answer:{" "}
          <strong>{q.answer}</strong>
        </p>
      </div>
    );
  })}
</details> */}

        </div>
      ))}
    </div>
  );
}

export default CreatorResults;
