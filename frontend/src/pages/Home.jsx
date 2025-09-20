import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleNavigate = (path) => navigate(path);

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome to WorkHub 🚀</h2>
        <p>Your freelance marketplace.</p>

        {user ? (
          <p>Logged in as <strong>{user.name} ({user.role})</strong></p>
        ) : (
          <p>Please register or login to continue.</p>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "15px" }}>
          <button className="btn btn-primary" onClick={() => handleNavigate("/dashboard")}>Go to Dashboard</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
