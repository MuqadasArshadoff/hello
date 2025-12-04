import { Router } from "express";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import Company from "../../models/Company.model.js";

const router = Router();

// ------------------- PUBLIC ROUTES -------------------

// Get public info of a company
router.get("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).select(
      "name description jobs location website email"
    );
    if (!company) return res.status(404).json({ message: "Company not found" });
    res.json(company);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Apply to a job (non-owner)
router.post("/:id/apply", isLoggedIn, async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).select("jobs");
    if (!company) return res.status(404).json({ message: "Company not found" });

    // Here you can save application in a separate collection
    // Example: Application.create({ userId: req.user._id, companyId: company._id, jobId: req.body.jobId })

    res.json({ message: "Applied successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ------------------- OWNER-ONLY ROUTES -------------------

// Middleware to check ownership
const isOwner = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: "Company not found" });

    if (company.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only owner can perform this action" });
    }

    req.company = company;
    next();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create company (owner will be logged-in user)
router.post("/create", isLoggedIn, async (req, res) => {
  try {
    const company = await Company.create({ ...req.body, owner: req.user._id });
    res.status(201).json({ message: "Company created", company });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update company
router.put("/:id", isLoggedIn, isOwner, async (req, res) => {
  try {
    Object.assign(req.company, req.body);
    await req.company.save();
    res.json({ message: "Company updated", company: req.company });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete company
router.delete("/:id", isLoggedIn, isOwner, async (req, res) => {
  try {
    // Use findByIdAndDelete instead of remove()
    await Company.findByIdAndDelete(req.company._id);
    res.json({ message: "Company deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// List all companies created by the owner
router.get("/", isLoggedIn, async (req, res) => {
  try {
    const companies = await Company.find({ owner: req.user._id });
    res.json(companies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
