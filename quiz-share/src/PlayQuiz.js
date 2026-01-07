import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "./supabase";
import { useEffect, useState } from "react";
import "./components/login/login.css"

function PlayQuiz() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);

  // player info
  const [playerName, setPlayerName] = useState("");
  const [started, setStarted] = useState(false);

  // quiz state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState("");

  // load quiz
  useEffect(() => {
    supabase
      .from("quizzes")
      .select("*")
      .eq("id", quizId)
      .single()
      .then(({ data }) => setQuiz(data));
  }, [quizId]);

  if (!quiz) return <p>Loading quiz...</p>;

  const currentQuestion = quiz.questions[currentIndex];

  // start quiz after name entered
  const startQuiz = () => {
    if (!playerName.trim()) {
      alert("Please enter your name");
      return;
    }
    setStarted(true);
  };

  const handleNext = () => {
    if (!selectedOption) {
      alert("Please select an option");
      return;
    }

    const updatedAnswers = {
      ...answers,
      [currentIndex]: selectedOption
    };

    setAnswers(updatedAnswers);
    setSelectedOption("");

    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      submitQuiz(updatedAnswers);
    }
  };

  const submitQuiz = async (finalAnswers) => {
    let score = 0;

    quiz.questions.forEach((q, i) => {
      if (q.answer === finalAnswers[i]) score++;
    });

    const { data, error } = await supabase
      .from("attempts")
      .insert({
        quiz_id: quizId,
        player_name: playerName,
        answers: finalAnswers,
        score
      })
      .select()
      .single();

    if (error || !data) {
      alert("Error submitting quiz");
      return;
    }

    navigate(`/result/${data.id}`);
  };

  /* =========================
     NAME SCREEN (FRIEND LOGIN)
     ========================= */
  if (!started) {
    return (
      <div className=" login-container p-md-5 p-3 main bg-white rounded text-center" >
        <h2 className="text-center">You are playing {quiz.creator_name}'s Quiz 🎮</h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          style={{ width: "100%", padding: "10px", marginTop: "20px" }}
        />

        <button
          onClick={startQuiz}
          style={{ marginTop: "20px", padding: "10px 20px" }}
        >
          Start Quiz
        </button>
      </div>
    );
  }

  /* =========================
     QUIZ SCREEN
     ========================= */
  return (
    <div className="main p-md-5 p-3 rounded">
      <h2 className="text-center">You are playing {quiz.creator_name}'s Quiz</h2>

      <h3 className="">
        Question {currentIndex + 1} of {quiz.questions.length}
      </h3>

      <p><strong>{currentQuestion.question}</strong></p>

      {currentQuestion.options.map((opt, i) => (
        <label key={i} style={{ display: "block", marginBottom: "8px" }}>
          <input
            type="radio"
            name="option"
            checked={selectedOption === opt}
            onChange={() => setSelectedOption(opt)}
          />
          {" "}{opt}
        </label>
      ))}

      <button className="px-3 p-2 fw-bold" onClick={handleNext}>
        {currentIndex === quiz.questions.length - 1
          ? "Submit Quiz"
          : "Next"}
      </button>
    </div>
  );
}

export default PlayQuiz;
