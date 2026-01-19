const express = require("express");
const protect = require("../middleware/authMiddleware");
const { checkPermission } = require("../middleware/permissionMiddleware");
const {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const router = express.Router();

router.get("/", protect, checkPermission("manageUsers"), getUsers);
router.post("/", protect, checkPermission("manageUsers"), createUser);
router.put("/:id", protect, checkPermission("manageUsers"), updateUser);
router.delete("/:id", protect, checkPermission("manageUsers"), deleteUser);

module.exports = router;
