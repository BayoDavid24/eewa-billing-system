const express = require("express");
const protect = require("../middleware/authMiddleware");
const { checkPermission } = require("../middleware/permissionMiddleware");
const { getBillingStats } = require("../controllers/adminBillingController");

const router = express.Router();

router.get(
  "/stats",
  protect,
  checkPermission("viewBilling"),
  getBillingStats
);

module.exports = router;
