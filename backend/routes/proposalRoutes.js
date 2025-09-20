import express from "express";
import {
  createProposal,
  getProposalsByProject,
  updateProposal,
  deleteProposal,
} from "../controllers/proposalController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Submit proposal
router.post("/", protect, createProposal);

// Get all proposals for a project
router.get("/project/:projectId", getProposalsByProject);

// Update proposal
router.put("/:id", protect, updateProposal);

// Delete/withdraw proposal
router.delete("/:id", protect, deleteProposal);

export default router;
