import React, { useState } from "react";

const CreateProposal = () => {
  const [proposal, setProposal] = useState({ projectId: "", description: "" });

  const handleChange = (e) => setProposal({ ...proposal, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Call API to submit proposal
    alert("Proposal submitted!");
  };

  return (
    <div className="container">
      <h2>Submit Proposal</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="projectId"
          placeholder="Project ID"
          value={proposal.projectId}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Proposal Description"
          value={proposal.description}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default CreateProposal;
