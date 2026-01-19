const express = require("express");
const router = express.Router();
const { login, register, me } = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, me); // 👈 REQUIRED

module.exports = router;
