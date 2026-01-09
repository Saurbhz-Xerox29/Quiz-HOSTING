/**
 * Role-based access control middleware
 * Usage: roleMiddleware("teacher")
 */
const roleMiddleware = (requiredRole) => {
  return (req, res, next) => {
    if (!req.user || req.user.role !== requiredRole) {
      return res.status(403).json({
        message: `Access denied. ${requiredRole} role required.`,
      });
    }
    next();
  };
};

export default roleMiddleware;
