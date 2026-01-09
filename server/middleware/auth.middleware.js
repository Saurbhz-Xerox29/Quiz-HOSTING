import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * AUTH MIDDLEWARE
 * - Verifies JWT token
 * - Attaches decoded user info to req.user
 * - Blocks unauthenticated access
 */
const authMiddleware = async (req, res, next) => {
  try {
    // 1️⃣ Get Authorization header
    const authHeader = req.headers.authorization;

    // 2️⃣ Check header existence
    if (!authHeader) {
      return res.status(401).json({
        message: "No token provided, authorization denied",
      });
    }

    // 3️⃣ Check Bearer format
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Invalid token format",
      });
    }

    // 4️⃣ Extract token
    const token = authHeader.split(" ")[1];

    // 5️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 6️⃣ Attach user info (id + role) to request
    const user = await User.findById(decoded.id).select("_id role");
    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = {
      id: user._id.toString(),
      role: user.role,
    };

    // 7️⃣ Continue to next middleware/controller
    next();
  } catch (error) {
    console.error("AUTH MIDDLEWARE ERROR:", error);

    return res.status(401).json({
      message: "Token is not valid or expired",
    });
  }
};

export default authMiddleware;
