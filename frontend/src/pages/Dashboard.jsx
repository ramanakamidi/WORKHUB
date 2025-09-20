import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <p>Please login to view your dashboard.</p>;

  const handleNavigate = (path) => navigate(path);

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard - {user.role.toUpperCase()}</h2>
        <p>Welcome, <strong>{user.name}</strong>!</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "15px" }}>

          {/* Admin */}
          {user.role === "admin" && (
            <>
              <button className="btn btn-primary" onClick={() => handleNavigate("/clients")}>Manage Clients</button>
              <button className="btn btn-primary" onClick={() => handleNavigate("/freelancers")}>Manage Freelancers</button>
              <button className="btn btn-primary" onClick={() => handleNavigate("/projects")}>Manage Projects</button>
              <button className="btn btn-primary" onClick={() => handleNavigate("/proposals")}>Manage Proposals</button>
            </>
          )}

          {/* Client */}
          {user.role === "client" && (
            <>
              <button className="btn btn-primary" onClick={() => handleNavigate("/freelancers")}>View Freelancers</button>
              <button className="btn btn-primary" onClick={() => handleNavigate("/projects/create")}>Post Project</button>
              <button className="btn btn-primary" onClick={() => handleNavigate("/proposals")}>Submit Proposal</button>
              <button className="btn btn-primary" onClick={() => handleNavigate("/projects/mine")}>My Projects</button>
            </>
          )}

          {/* Freelancer */}
          {user.role === "freelancer" && (
            <>
              <button className="btn btn-primary" onClick={() => handleNavigate("/profile")}>Update Profile</button>
              <button className="btn btn-primary" onClick={() => handleNavigate("/proposals/received")}>View Proposals</button>
              <button className="btn btn-success" onClick={() => handleNavigate("/proposals/accept")}>Accept Proposal</button>
              <button className="btn btn-danger" onClick={() => handleNavigate("/proposals/reject")}>Reject Proposal</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
