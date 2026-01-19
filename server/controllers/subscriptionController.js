const Subscription = require("../models/Subscription");
const Plan = require("../models/Plan");
const Invoice = require("../models/Invoice");

// CREATE SUBSCRIPTION
exports.createSubscription = async (req, res) => {
  const { planId } = req.body;

  const plan = await Plan.findById(planId);
  if (!plan) {
    return res.status(404).json({ message: "Plan not found" });
  }

  // Cancel existing active subscription for this user
  await Subscription.updateMany(
    { user: req.user._id, status: "active" },
    { status: "canceled" }
  );

  const nextBillingDate = new Date();
  nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);

  const subscription = await Subscription.create({
    user: req.user._id,
    plan: plan._id,
    status: "active",
    nextBillingDate,
  });

  // Generate first invoice
    await Invoice.create({
      user: req.user._id,              // ✅ REQUIRED
      subscription: subscription._id,
      invoiceNumber: `INV-${Date.now()}`,
      amount: plan.price,
      status: "paid",
    });


  res.status(201).json(subscription);
};

// CANCEL SUBSCRIPTION
exports.cancelSubscription = async (req, res) => {
  const subscription = await Subscription.findOne({
    user: req.user._id,
    status: "active",
  });

  if (!subscription) {
    return res.status(404).json({ message: "No active subscription found" });
  }

  subscription.status = "canceled";
  await subscription.save();

  res.json({ message: "Subscription canceled" });
};

// GET ACTIVE SUBSCRIPTION
exports.getMySubscription = async (req, res) => {
  const subscription = await Subscription.findOne({
    user: req.user._id,
    status: "active",
  }).populate("plan");

  res.json(subscription);
};
