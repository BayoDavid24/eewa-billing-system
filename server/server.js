const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  })
  .catch((err) => console.error(err));

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/users", require("./routes/userRoutes"));

app.use("/api/seed/routes", require("./routes/seedRoutes"));

app.use("/api/roles", require("./routes/roleRoutes"));

app.use("/api/seed/plan", require("./routes/planSeedRoutes"));

app.use("/api/subscriptions", require("./routes/subscriptionRoutes"));

app.use("/api/invoices", require("./routes/invoiceRoutes"));

app.use("/api/admin/billing", require("./routes/adminBillingRoutes"));

app.use("/api/plans", require("./routes/planRoutes"));

app.use("/api/dashboard", require("./routes/dashboardRoutes"));

app.use("/api/paystack", require("./routes/paystackRoutes"));

