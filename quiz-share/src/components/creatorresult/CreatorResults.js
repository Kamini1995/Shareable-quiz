import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import "./creatorresult.css";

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
    <div className="main p-md-5 p-3 rounded" >
      <h2 className="mb-2 text-center">Friend Attempts</h2>
      <h3 className="fs-4 mb-3 text-center text-decoration-underline text-danger">
        Quiz created by <strong>{quiz.creator_name}</strong>
      </h3>

      {attempts.length === 0 && <p>No attempts yet.</p>}

     
      <table className="table table-bordered table-striped align-middle text-center">
  <thead className="table-light">
    <tr>
      <th>S.no</th>
      <th>Name</th>
      <th>Score</th>
      <th>View Answers</th>
    </tr>
  </thead>

  <tbody>
    {attempts.map((a, index) => (
      <tr key={a.id}>
        <td>{index + 1}</td>

        <td>{a.player_name}</td>

        <td className="">
          {a.score} / {quiz.questions.length}
        </td>

        <td className="text-center">
          <button
            className="px-3 p-2"
            onClick={() =>
              window.open(`/result/answers/${a.id}`, "_blank")
            }
          >
            <i className="bi bi-eye"></i>
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

    </div>
  );
}

export default CreatorResults;
