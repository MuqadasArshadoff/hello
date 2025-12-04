export const isCompanyOwner = (req, res, next) => {
  if (req.user.userRole !== "company-owner") {
    return res
      .status(403)
      .json({ message: "Only company owner can post jobs" });
  }
  next();
};
