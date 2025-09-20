import React, { useState } from "react";

const Proposals = () => {
  const [form, setForm] = useState({ projectId: "", proposalText: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Proposal submitted for project ${form.projectId}`);
    setForm({ projectId: "", proposalText: "" });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Submit Proposal</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="projectId"
            placeholder="Project ID"
            value={form.projectId}
            onChange={handleChange}
          />
          <input
            type="text"
            name="proposalText"
            placeholder="Your Proposal"
            value={form.proposalText}
            onChange={handleChange}
          />
          <button type="submit" className="btn btn-primary">
            Submit Proposal
          </button>
        </form>
      </div>
    </div>
  );
};

export default Proposals;
