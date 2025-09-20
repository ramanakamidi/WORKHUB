import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import CreateProject from "./pages/CreateProject";
import Proposals from "./pages/Proposals";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import Freelancers from "./pages/Freelancers";
import CreateProposal from "./pages/CreateProposal";
import MyProposals from "./pages/MyProposals";

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/create" element={<CreateProject />} />
          <Route path="/proposals" element={<Proposals />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/freelancers" element={<Freelancers />} />
          <Route path="/proposals/create" element={<CreateProposal />} />
          <Route path="/proposals/mine" element={<MyProposals />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
