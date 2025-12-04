import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  jobMode: { type: String, enum: ["onsite", "remote", "hybrid"], required: true },
  salaryAmount: { type: Number, required: true },
  salaryType: { type: String, enum: ["monthly","weekly","daily","hourly"], required: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
}, { timestamps: true });

const Job =  mongoose.model("Job", jobSchema);

export default Job;
