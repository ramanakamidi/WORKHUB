import Proposal from "../models/Proposal.js";

// Create proposal
export const createProposal = async (req, res) => {
  try {
    const { project, coverLetter, bidAmount } = req.body;
    const proposal = await Proposal.create({
      project,
      freelancer: req.user._id,
      coverLetter,
      bidAmount,
    });
    res.status(201).json(proposal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get proposals by project
export const getProposalsByProject = async (req, res) => {
  try {
    const proposals = await Proposal.find({ project: req.params.projectId }).populate(
      "freelancer",
      "name email"
    );
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update proposal
export const updateProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);
    if (!proposal) return res.status(404).json({ message: "Proposal not found" });

    if (proposal.freelancer.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    Object.assign(proposal, req.body);
    const updatedProposal = await proposal.save();
    res.json(updatedProposal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete/withdraw proposal
export const deleteProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);
    if (!proposal) return res.status(404).json({ message: "Proposal not found" });

    if (proposal.freelancer.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await proposal.remove();
    res.json({ message: "Proposal withdrawn" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
