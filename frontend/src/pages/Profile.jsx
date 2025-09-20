import React, { useState } from "react";

const Profile = () => {
  const savedUser = JSON.parse(localStorage.getItem("user")) || {};
  const [form, setForm] = useState({
    name: savedUser.name || "",
    email: savedUser.email || "",
    bio: savedUser.bio || "",
    skills: savedUser.skills || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save profile locally for now
    const updatedUser = { ...savedUser, ...form };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Profile updated!");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Profile</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="bio"
            placeholder="Short Bio"
            value={form.bio}
            onChange={handleChange}
          />
          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={form.skills}
            onChange={handleChange}
          />
          <button type="submit" className="btn btn-primary">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
