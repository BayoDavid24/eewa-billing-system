const express = require("express");
const Plan = require("../models/Plan");

const router = express.Router();

router.post("/plans", async (req, res) => {
  await Plan.deleteMany();

  const plans = await Plan.insertMany([
    { name: "Free", price: 0, billingCycle: "monthly" },
    { name: "Pro", price: 20, billingCycle: "monthly" },
    { name: "Enterprise", price: 99, billingCycle: "monthly" },
  ]);

  res.json(plans);
});

module.exports = router;
