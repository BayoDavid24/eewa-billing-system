const payWithPaystack = async () => {
  const res = await api.post("/paystack/initialize", {
    amount: plan.price * 100,
  });

  window.location.href = res.data.authorization_url;
};
