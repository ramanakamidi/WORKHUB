import React, { useEffect, useState } from "react";

const MyProposals = () => {
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    // Fetch client's proposals from backend
    setProposals([
      { id: 1, project: "Website", status: "Pending" },
      { id: 2, project: "App", status: "Accepted" },
    ]);
  }, []);

  return (
    <div className="container">
      <h2>My Proposals</h2>
      {proposals.length === 0 ? (
        <p>You have not submitted any proposals.</p>
      ) : (
        <ul>
          {proposals.map((p) => (
            <li key={p.id}>
              <strong>{p.project}</strong> - {p.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyProposals;
