const Invoice = require("../models/Invoice");
const Subscription = require("../models/Subscription");

exports.getMyInvoices = async (req, res) => {
  const subscription = await Subscription.findOne({ user: req.user._id });

  if (!subscription) {
    return res.json([]);
  }

  const invoices = await Invoice.find({
    subscription: subscription._id,
  }).sort({ issuedDate: -1 });

  res.json(invoices);
};
