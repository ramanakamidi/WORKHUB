import React, { useEffect, useState } from "react";

const Freelancers = () => {
  const [freelancers, setFreelancers] = useState([]);

  useEffect(() => {
    // Fetch freelancers from backend
    // Example: fetch("/api/freelancers")
    setFreelancers([
      { id: 1, name: "Alice", skills: "React, Node" },
      { id: 2, name: "Bob", skills: "Python, Django" },
    ]);
  }, []);

  return (
    <div className="container">
      <h2>Freelancers</h2>
      {freelancers.length === 0 ? (
        <p>No freelancers available</p>
      ) : (
        <ul>
          {freelancers.map((f) => (
            <li key={f.id}>
              <strong>{f.name}</strong> - {f.skills}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Freelancers;
