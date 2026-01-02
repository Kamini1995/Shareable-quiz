import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

function CreatorAnswers() {
  const { attemptId } = useParams();

  const [attempt, setAttempt] = useState(null);
  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      // Fetch attempt
      const { data: attemptData } = await supabase
        .from("attempts")
        .select("*")
        .eq("id", attemptId)
        .single();

      setAttempt(attemptData);

      // Fetch quiz
      const { data: quizData } = await supabase
        .from("quizzes")
        .select("*")
        .eq("id", attemptData.quiz_id)
        .single();

      setQuiz(quizData);
    };

    fetchData();
  }, [attemptId]);

  if (!attempt || !quiz) return <p>Loading answers...</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto" }}>
      <h2>Answers by {attempt.player_name}</h2>

      {quiz.questions.map((q, index) => {
        const userAnswer = attempt.answers?.[index];
        const isCorrect = userAnswer === q.answer;

        return (
          <div
            key={index}
            style={{
              marginTop: "15px",
              padding: "12px",
              borderRadius: "6px",
              backgroundColor: userAnswer
                ? isCorrect
                  ? "#d4edda" // green
                  : "#f8d7da" // red
                : "#f1f1f1"
            }}
          >
            <p>
              <strong>Q{index + 1}.</strong> {q.question}
            </p>

            <p>
              Your Answer:{" "}
              <strong>{userAnswer || "Not Answered"}</strong>
            </p>

            <p>
              Correct Answer: <strong>{q.answer}</strong>
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default CreatorAnswers;
