import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/login/Login";
import CreateQuiz from "./components/createquiz/CreateQuiz";
import PlayQuiz from "./PlayQuiz";
import Result from "./Result";
import CreatorResults from "./components/creatorresult/CreatorResults";
import CreatorAnswers from "./CreatorAnswers";
import FriendAnswers from "./FriendAnswers";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/create" element={<CreateQuiz />} />
        <Route path="/create/:quizId" element={<CreateQuiz />} />
        <Route path="/quiz/:quizId" element={<PlayQuiz />} />
        <Route path="/result/:attemptId" element={<Result />} />
        <Route path="/creator/:quizId" element={<CreatorResults />} />
        <Route path="/creator/answers/:attemptId" element={<CreatorAnswers />}/>
        <Route path="/result/answers/:attemptId" element={<FriendAnswers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
