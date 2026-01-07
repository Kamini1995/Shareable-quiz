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
    <div className="main p-5 p-3 rounded">
      <h2 className="text-center mb-2">{attempt.player_name}'s Result</h2>
    
      <div className="table-responsive rounded overflow-hidden border">
      <table className="table table-bordered mb-0 text-center align-items-center">
      <thead className="table-light">
      <tr>
        <th className="align-middle">Name</th>
        <th className="align-middle">Score</th>
        <th className="align-middle">View Answers</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="align-middle">{attempt.player_name}</td>
        <td className="align-middle">
          {attempt.score} / {quiz.questions.length}
        </td>
        <td className="align-middle">
          <button className="p-2 px-3 fs-6 fw-bold" onClick={() => window.open(`/result/answers/${attemptId}`, "_blank")}>
            <i class="bi bi-eye"></i>
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>

    </div>
  );
}

export default Result;
