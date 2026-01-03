import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../../supabase";
import "./createquiz.css";

function CreateQuiz() {
  const { quizId: paramQuizId } = useParams();
  const navigate = useNavigate();

  const creator = sessionStorage.getItem("playerName");
  const TOTAL_QUESTIONS = 5;

  // quiz state
  const [quizId, setQuizId] = useState(null);
  const [shareLink, setShareLink] = useState("");

  // creation state
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // form state
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  /* ----------------------------------
     Guard: require login
  ---------------------------------- */
  useEffect(() => {
    if (!creator) {
      alert("Please login first");
      navigate("/");
    }
  }, [creator, navigate]);

  /* ----------------------------------
     Load quiz if URL has quizId
  ---------------------------------- */
  useEffect(() => {
    if (!paramQuizId) return;

    const loadQuiz = async () => {
      const { data, error } = await supabase
        .from("quizzes")
        .select("*")
        .eq("id", paramQuizId)
        .single();

      if (error || !data) {
        alert("Quiz not found");
        navigate("/create");
        return;
      }

      setQuizId(data.id);
      setShareLink(`${window.location.origin}/quiz/${data.id}`);
    };

    loadQuiz();
  }, [paramQuizId, navigate]);

  /* ----------------------------------
     Helpers
  ---------------------------------- */
  const isValid = () =>
    question.trim() &&
    options.every(o => o.trim()) &&
    answer.trim();

  const resetForm = () => {
    setQuestion("");
    setOptions(["", "", "", ""]);
    setAnswer("");
  };

  /* ----------------------------------
     Save question (Q1 → Q4)
  ---------------------------------- */
  const saveQuestion = () => {
    if (!isValid()) {
      alert("Fill all fields");
      return;
    }

    setQuestions(prev => [...prev, { question, options, answer }]);
    resetForm();
    setCurrentIndex(prev => prev + 1);
  };

  /* ----------------------------------
     Save last question & create quiz
  ---------------------------------- */
  const generateQuiz = async () => {
    if (!isValid()) {
      alert("Fill all fields");
      return;
    }

    const finalQuestions = [
      ...questions,
      { question, options, answer }
    ];

    if (finalQuestions.length !== TOTAL_QUESTIONS) {
      alert("Quiz must have exactly 5 questions");
      return;
    }

    const { data, error } = await supabase
      .from("quizzes")
      .insert({
        creator_name: creator,
        questions: finalQuestions
      })
      .select()
      .single();

    if (error) {
      alert("Quiz creation failed");
      return;
    }

    // redirect to URL-based route
    navigate(`/create/${data.id}`);
  };

  /* ----------------------------------
     UI
  ---------------------------------- */
  return (
    <div className="main p-md-5 p-3" style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>Create {creator}'s Quiz</h2>

      {/* =============================
          CREATE MODE
         ============================= */}
      {!quizId && (
        <>
          <h3>
            Question {currentIndex + 1} / {TOTAL_QUESTIONS}
          </h3>

          <input
            type="text"
            placeholder="Enter question"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          {options.map((opt, i) => (
            <input
              key={i}
              type="text"
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={e => {
                const copy = [...options];
                copy[i] = e.target.value;
                setOptions(copy);
              }}
              style={{ width: "100%", marginBottom: "8px" }}
            />
          ))}

          <input
            type="text"
            placeholder="Correct Answer"
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          {currentIndex < TOTAL_QUESTIONS - 1 && (
            <button onClick={saveQuestion}>
              Save & Next Question
            </button>
          )}

          {currentIndex === TOTAL_QUESTIONS - 1 && (
            <button onClick={generateQuiz}>
              Generate Quiz
            </button>
          )}
        </>
      )}

      {/* =============================
          SHARE MODE
         ============================= */}
      {quizId && shareLink && (
        <div className="share-link-sec p-4">
          <p className="fw-bold fs-5">Share this link with your friend:</p>
          <input type="text" className="overflow-hidden no-wrap" value={shareLink} readOnly onClick={e => e.target.select()}/>

          <button
            className="mt-2"
            onClick={() => {
              navigator.clipboard.writeText(shareLink);
              alert("Link copied!");
            }}
          >
            Copy Link
          </button>

          <p style={{ color: "red", marginTop: "10px" }}>
            ⚠️ Ask your friend to open this link in:
            <br />• Incognito window
            <br />• Another browser
            <br />• Another device
          </p>

          <p>
            View friend results 👉{" "}
            <a href={`/creator/${quizId}`} target="_blank" rel="noreferrer">
              Open Results
            </a>
          </p>

          <button
            className="mt-3"
            onClick={() => navigate("/create")}
          >
            Create New Quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default CreateQuiz;
