const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Subscription = require("../models/Subscription");
const Invoice = require("../models/Invoice");
const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.get("/stats", protect, admin, async (req, res) => {
  const users = await User.countDocuments();
  const activeUsers = await User.countDocuments({ status: "active" });
  const activeSubscriptions = await Subscription.countDocuments({
    status: "active",
  });

  const mrrResult = await Subscription.aggregate([
    { $match: { status: "active" } },
    {
      $lookup: {
        from: "plans",
        localField: "plan",
        foreignField: "_id",
        as: "plan",
      },
    },
    { $unwind: "$plan" },
    {
      $group: {
        _id: null,
        total: { $sum: "$plan.price" },
      },
    },
  ]);

  const mrr = mrrResult[0]?.total || 0;

  res.json({
    users,
    activeUsers,
    activeSubscriptions,
    mrr,
  });
});

module.exports = router;
