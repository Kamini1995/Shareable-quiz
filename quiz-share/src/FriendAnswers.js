import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

function FriendAnswers() {
  const { attemptId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [attempt, setAttempt] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const { data: attemptData } = await supabase
        .from("attempts")
        .select("*")
        .eq("id", attemptId)
        .single();

      setAttempt(attemptData);

      const { data: quizData } = await supabase
        .from("quizzes")
        .select("*")
        .eq("id", attemptData.quiz_id)
        .single();

      setQuiz(quizData);
    };

    loadData();
  }, [attemptId]);

  if (!quiz || !attempt) return <p>Loading answers...</p>;

  return (
    <div className="main p-md-5 p-3 rounded bg-white">
      <h2 className="text-center">Answers – {attempt.player_name}</h2>

      {quiz.questions.map((q, i) => {
        const userAnswer = attempt.answers?.[i];
        const correct = userAnswer === q.answer;

        return (
          <div
            key={i}
            style={{
              marginTop: "15px",
              padding: "12px",
              borderRadius: "6px",
              backgroundColor: userAnswer
                ? correct
                  ? "#d4edda" // green
                  : "#f8d7da" // red
                : "#f1f1f1"
            }}
          >
            <p>
              <strong>Q{i + 1}.</strong> {q.question}
            </p>

            <p>
              Your Answer:{" "}
              <strong>{userAnswer || "Not Answered"}</strong>
            </p>

            <p style={{ fontSize: "18px" }}>
              {correct ? "✅ Correct" : "❌ Wrong"}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default FriendAnswers;
