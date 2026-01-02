import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Create & Share Your Quiz 🎯</h1>
      <p>Create a quiz and challenge your friends</p>

      <button onClick={() => navigate("/create")}>
        Get Started
      </button>
    </div>
  );
}

export default Home;
