const express = require("express");
const router = express.Router();
const Invoice = require("../models/Invoice");
const protect = require("../middleware/authMiddleware");

router.get("/me", protect, async (req, res) => {
  const invoices = await Invoice.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(invoices);
});

module.exports = router;
