import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create a new project
router.post("/", protect, createProject);

// Get all projects
router.get("/", getProjects);

// Get a project by ID
router.get("/:id", getProjectById);

// Update project by ID
router.put("/:id", protect, updateProject);

// Delete project by ID
router.delete("/:id", protect, deleteProject);

export default router;
