import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["job", "application", "company", "system"], default: "system" },
    title: { type: String, required: true },
    message: { type: String, required: true },
    data: { type: Object, default: {} }, // optional meta (e.g., { jobId, applicationId })
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Notification = mongoose.models.Notification || mongoose.model("Notification", notificationSchema);
export default Notification;
