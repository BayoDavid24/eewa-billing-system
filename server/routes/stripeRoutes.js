const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/checkout", protect, async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "subscription",
    line_items: [{
      price_data: {
        currency: "usd",
        recurring: { interval: "month" },
        product_data: { name: "Pro Plan" },
        unit_amount: 2000,
      },
      quantity: 1,
    }],
    success_url: "http://localhost:5173/payment-success",
    cancel_url: "http://localhost:5173/payment-cancel",
  });

  res.json({ url: session.url });
});
