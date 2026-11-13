
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.organizationMember?.role;

    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to perform this action",
      });
    }

    next();
  };
};

module.exports = authorizeRoles;
