import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

function Result() {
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

  if (!quiz || !attempt) return <p>Loading result...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>{attempt.player_name}'s Result</h2>

      <table
        border="1"
        width="100%"
        style={{ borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
            <th>View Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{attempt.player_name}</td>
            <td>
              {attempt.score} / {quiz.questions.length}
            </td>
            <td>
              <button
                onClick={() =>
                  window.open(
                    `/result/answers/${attemptId}`,
                    "_blank"
                  )
                }
              >
                View Answers
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Result;
