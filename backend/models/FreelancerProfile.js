import mongoose from "mongoose";

const freelancerProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bio: { type: String },
    skills: [{ type: String }],
    hourlyRate: { type: Number },
    experience: { type: Number }, // years
    portfolioLinks: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("FreelancerProfile", freelancerProfileSchema);
