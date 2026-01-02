import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function FriendLogin() {
  const { quizId } = useParams();
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const startQuiz = () => {
    if (!name.trim()) return alert("Enter your name");
    sessionStorage.setItem("playerName", name);
    navigate(`/play/${quizId}`);
  };

  return (
    <div>
      <h2>Enter Your Name to Start Quiz</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={startQuiz}>Start Quiz</button>
    </div>
  );
}

export default FriendLogin;
