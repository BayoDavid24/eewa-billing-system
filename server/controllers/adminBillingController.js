const Invoice = require("../models/Invoice");
const Subscription = require("../models/Subscription");

exports.getBillingStats = async (req, res) => {
  const totalRevenue = await Invoice.aggregate([
    { $match: { status: "paid" } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const activeSubscriptions = await Subscription.countDocuments({
    status: "active",
  });

  const totalInvoices = await Invoice.countDocuments();

  res.json({
    totalRevenue: totalRevenue[0]?.total || 0,
    activeSubscriptions,
    totalInvoices,
  });
};
