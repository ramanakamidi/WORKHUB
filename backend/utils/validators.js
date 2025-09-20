// Simple input validation functions

// Validate email format
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validate password (min 6 chars)
export const isValidPassword = (password) => {
  return typeof password === "string" && password.length >= 6;
};

// Validate project input
export const validateProject = (project) => {
  const { title, description, budget } = project;
  if (!title || !description || !budget) return false;
  if (typeof title !== "string" || typeof description !== "string") return false;
  if (typeof budget !== "number" || budget <= 0) return false;
  return true;
};

// Validate freelancer profile input
export const validateFreelancerProfile = (profile) => {
  const { bio, skills, hourlyRate } = profile;
  if (!bio || !skills || !hourlyRate) return false;
  if (typeof bio !== "string") return false;
  if (!Array.isArray(skills)) return false;
  if (typeof hourlyRate !== "number" || hourlyRate <= 0) return false;
  return true;
};

// Validate proposal input
export const validateProposal = (proposal) => {
  const { project, coverLetter, bidAmount } = proposal;
  if (!project || !coverLetter || !bidAmount) return false;
  if (typeof coverLetter !== "string") return false;
  if (typeof bidAmount !== "number" || bidAmount <= 0) return false;
  return true;
};
