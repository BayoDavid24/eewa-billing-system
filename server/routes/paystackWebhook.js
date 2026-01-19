router.post("/webhook", async (req, res) => {
  const event = req.body;

  if (event.event === "charge.success") {
    // 1. Create Invoice
    // 2. Activate Subscription
  }

  res.sendStatus(200);
});
