// server/middleware/role.middleware.js

export const requireTeacher = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (req.user.role !== "teacher") {
    return res
      .status(403)
      .json({ message: "Access denied. Teacher role required." });
  }

  next();
};
