const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const paystack = require("../services/paystack");

router.post("/initialize", auth, async (req, res) => {
  const { amount } = req.body;

  const response = await paystack.initializePayment({
    email: req.user.email,
    amount,
  });

  res.json(response);
});

module.exports = router;
