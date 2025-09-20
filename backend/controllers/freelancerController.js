import FreelancerProfile from "../models/FreelancerProfile.js";

// Create profile
export const createFreelancer = async (req, res) => {
  try {
    const { bio, skills, hourlyRate, experience, portfolioLinks } = req.body;
    const existingProfile = await FreelancerProfile.findOne({ user: req.user._id });
    if (existingProfile) return res.status(400).json({ message: "Profile exists" });

    const profile = await FreelancerProfile.create({
      user: req.user._id,
      bio,
      skills,
      hourlyRate,
      experience,
      portfolioLinks,
    });

    res.status(201).json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all freelancers
export const getFreelancers = async (req, res) => {
  try {
    const freelancers = await FreelancerProfile.find().populate("user", "name email");
    res.json(freelancers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get freelancer by ID
export const getFreelancerById = async (req, res) => {
  try {
    const freelancer = await FreelancerProfile.findById(req.params.id).populate("user", "name email");
    if (!freelancer) return res.status(404).json({ message: "Profile not found" });
    res.json(freelancer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update profile
export const updateFreelancer = async (req, res) => {
  try {
    const profile = await FreelancerProfile.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    if (profile.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    Object.assign(profile, req.body);
    const updatedProfile = await profile.save();
    res.json(updatedProfile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete profile
export const deleteFreelancer = async (req, res) => {
  try {
    const profile = await FreelancerProfile.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    if (profile.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await profile.remove();
    res.json({ message: "Profile deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
