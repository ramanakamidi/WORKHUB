import React, { useState } from "react";

const Projects = () => {
  const [projects] = useState([
    { id: 1, title: "Build React App", description: "Create a portfolio app" },
    { id: 2, title: "Design Landing Page", description: "Marketing website" },
  ]); // Replace with API fetch later

  return (
    <div className="container">
      <h2>Projects</h2>
      {projects.length === 0 && <p>No projects available.</p>}
      {projects.map((project) => (
        <div key={project.id} className="card">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Projects;
