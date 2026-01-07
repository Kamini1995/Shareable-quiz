import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!name.trim()) return;

    sessionStorage.setItem("playerName", name);
    navigate("/create");
  };

  return (
    <div className="container">
    <div className="login-container main border p-md-5 p-3 rounded bg-white text-center">
      <h2 className="">Enter your name</h2>
      <input type="text" className="p-2 w-100 mt-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)}/>
      <button onClick={handleLogin} className="mt-3 p-2 px-3 fw-bold">
        Continue
      </button>
    </div>
    </div>
  );
}

export default Login;
