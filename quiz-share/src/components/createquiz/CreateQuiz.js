import { useState, useEffect } from "react";
import { supabase } from "../../supabase";
import "./createquiz.css";

function CreateQuiz() {
  const creator = sessionStorage.getItem("playerName");

  const TOTAL_QUESTIONS = 5;

  // all saved questions
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // current form
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  const [shareLink, setShareLink] = useState("");
  const [quizId, setQuizId] = useState("");

  useEffect(() => {
    if (!creator) {
      alert("Please login first");
      window.location.href = "/";
    }
  }, [creator]);

  // validate form
  const isValid = () =>
    question.trim() &&
    options.every(o => o.trim()) &&
    answer.trim();

  // save question (Q1 → Q4)
  const saveQuestion = () => {
    if (!isValid()) {
      alert("Fill all fields");
      return;
    }

    setQuestions(prev => [
      ...prev,
      { question, options, answer }
    ]);

    setQuestion("");
    setOptions(["", "", "", ""]);
    setAnswer("");

    setCurrentIndex(prev => prev + 1);
  };

  // save last question + create quiz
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

    setQuizId(data.id);
    setShareLink(`${window.location.origin}/quiz/${data.id}`);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>Create {creator}'s Quiz</h2>

      {!shareLink && (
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

      {shareLink && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            background: "#f9f9f9"
          }}
        >
          <p><strong>Share this link with your friend:</strong></p>

          <input
            type="text"
            value={shareLink}
            readOnly
            style={{ width: "100%", padding: "8px" }}
            onClick={e => e.target.select()}
          />

          <button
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
            <a
              href={`/creator/${quizId}`}
              target="_blank"
              rel="noreferrer"
            >
              Open Results
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default CreateQuiz;
