const express = require("express");
const protect = require("../middleware/authMiddleware");
const { checkPermission } = require("../middleware/permissionMiddleware");
const {
  getRoles,
  createRole,
  updateRole,
  deleteRole,
} = require("../controllers/roleController");

const router = express.Router();

router.get("/", protect, checkPermission("manageRoles"), getRoles);
router.post("/", protect, checkPermission("manageRoles"), createRole);
router.put("/:id", protect, checkPermission("manageRoles"), updateRole);
router.delete("/:id", protect, checkPermission("manageRoles"), deleteRole);

module.exports = router;
