import mongoose from "mongoose";

// Job schema for company jobs
const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
  },
  { _id: false }
);

// Company schema
const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    website: { type: String },
    description: { type: String },
    location: { type: String },

    // Jobs array for public listing
    jobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job", default: [] }],


    // Company owner (required)
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// Model export
const Company =
  mongoose.models.Company || mongoose.model("Company", companySchema);

export default Company;
