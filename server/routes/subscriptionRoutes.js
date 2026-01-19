const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createSubscription,
  cancelSubscription,
  getMySubscription,
} = require("../controllers/subscriptionController");
const Subscription = require("../models/Subscription");

const router = express.Router();

router.post("/", protect, createSubscription);
router.get("/me", protect, async (req, res) => {
  const subscription = await Subscription
    .findOne({ user: req.user.id })
    .populate("plan");

  res.json(subscription);
});
router.delete("/cancel", protect, cancelSubscription);

module.exports = router;
