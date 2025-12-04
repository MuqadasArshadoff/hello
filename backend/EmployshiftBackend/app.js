import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./src/core/database/index.js";
import { errorHandler } from "./src/core/middleware/errorHandler.js";

// Existing modules
import userRoutes from "./src/modules/user/user.route.js";
import companyRoutes from "./src/modules/company/company.routes.js";
import jobRoutes from "./src/modules/job/job.routes.js";
import jobApplierRoutes from "./src/modules/jobapplier/jobApplier.routes.js";
import applicationRoutes from "./src/modules/application/application.routes.js";

// New modules
import bookmarkRoutes from "./src/modules/bookmark/bookmark.routes.js";
import notificationRoutes from "./src/modules/notification/notification.routes.js";
import chatRoutes from "./src/modules/chat/message.routes.js";
import reviewRoutes from "./src/modules/review/review.routes.js";
import adminRoutes from "./src/modules/admin/admin.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// Connect Database
await connectDB();

// Routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/companies", companyRoutes);
app.use("/api/v1/jobs", jobRoutes);
app.use("/api/v1/job-applier", jobApplierRoutes);
app.use("/api/v1/applications", applicationRoutes);

// New module routes
app.use("/api/v1/bookmarks", bookmarkRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/chats", chatRoutes);
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/admin", adminRoutes);

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
