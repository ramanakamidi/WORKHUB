import express from "express";
import {
  createFreelancer,
  getFreelancers,
  getFreelancerById,
  updateFreelancer,
  deleteFreelancer,
} from "../controllers/freelancerController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create freelancer profile
router.post("/", protect, createFreelancer);

// Get all freelancers
router.get("/", getFreelancers);

// Get freelancer by ID
router.get("/:id", getFreelancerById);

// Update freelancer profile
router.put("/:id", protect, updateFreelancer);

// Delete freelancer profile
router.delete("/:id", protect, deleteFreelancer);

export default router;
