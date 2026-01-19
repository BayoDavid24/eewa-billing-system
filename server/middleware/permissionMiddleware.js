const Role = require("../models/Role");

const checkPermission = (permission) => {
  return async (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(403).json({ message: "Access denied" });
    }

    const role = await Role.findById(req.user.role);

    if (!role || !role.permissions[permission]) {
      return res.status(403).json({ message: "Permission denied" });
    }

    next();
  };
};

module.exports = { checkPermission };
