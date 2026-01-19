/****
import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

const Billing = () => {
  const [plans, setPlans] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBillingData = async () => {
    try {
      const [plansRes, subRes, invRes] = await Promise.all([
        api.get("/billing/plans"),
        api.get("/billing/subscription"),
        api.get("/billing/invoices"),
      ]);

      setPlans(plansRes.data);
      setSubscription(subRes.data);
      setInvoices(invRes.data);
    } catch (err) {
      console.error("Failed to load billing data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBillingData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <p>Loading billing...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Billing</h1>

      {// Current Plan }
      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-lg font-semibold mb-2">Current Plan</h2>

        {subscription ? (
          <>
            <p className="text-xl font-bold">
              {subscription.plan.name}
            </p>
            <p className="text-gray-600">
              ${subscription.plan.price} /{" "}
              {subscription.plan.billing_cycle}
            </p>
            <p className="mt-2 text-sm text-green-600">
              Status: {subscription.status}
            </p>
          </>
        ) : (
          <p>No active subscription</p>
        )}
      </div>

      {// Plans }
      <h2 className="text-xl font-semibold mb-4">Plans</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className="bg-white p-6 rounded shadow"
          >
            <h3 className="text-lg font-bold mb-2">
              {plan.name}
            </h3>
            <p className="text-2xl font-bold mb-4">
              ${plan.price}
            </p>
            <p className="text-gray-600 mb-4">
              {plan.billing_cycle}
            </p>

            <button className="w-full bg-blue-600 text-white py-2 rounded">
              {subscription?.plan._id === plan._id
                ? "Current Plan"
                : "Select Plan"}
            </button>
          </div>
        ))}
      </div>

      {// Invoices }
      <h2 className="text-xl font-semibold mb-4">Invoices</h2>

      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Invoice #</th>
              <th className="p-4 text-left">Amount</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv._id} className="border-t">
                <td className="p-4">{inv.invoice_number}</td>
                <td className="p-4">${inv.amount}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      inv.status === "paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="p-4">
                  {new Date(inv.issued_date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default Billing;
 ****/
import { useState, useEffect } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";
import PaymentModal from "../components/PaymentModal";

const Billing = () => {
  const [plans, setPlans] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch plans
  useEffect(() => {
    const fetchPlans = async () => {
      const res = await api.get("/plans");
      setPlans(res.data);
    };
    fetchPlans();
  }, []);

  // Fetch subscription
  useEffect(() => {
    const fetchSubscription = async () => {
      const res = await api.get("/subscriptions/me");
      setSubscription(res.data);
    };
    fetchSubscription();
  }, []);

  // Fetch invoices
  useEffect(() => {
    const fetchInvoices = async () => {
      const res = await api.get("/invoices/me");
      setInvoices(res.data);
      setLoading(false);
    };
    fetchInvoices();
  }, []);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    setSubscription({
      plan: selectedPlan,
      status: "active",
    });

    setInvoices((prev) => [
      {
        _id: Date.now(),
        invoice_number: `INV-${Math.floor(Math.random() * 10000)}`,
        amount: selectedPlan.price,
        status: "paid",
        issued_date: new Date().toISOString(),
      },
      ...prev,
    ]);

    setShowPayment(false);
  };

  const handleClosePayment = async (success) => {
  setShowPayment(false);

  if (success) {
    const [subRes, invRes] = await Promise.all([
      api.get("/subscriptions/me"),
      api.get("/invoices/me"),
    ]);

    setSubscription(subRes.data);
    setInvoices(invRes.data);
  }
};



  if (loading) {
    return (
      <DashboardLayout>
        <p>Loading billing...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Billing</h1>

      {/* Current Plan */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-lg font-semibold mb-2">Current Plan</h2>

        {subscription ? (
          <>
            <p className="text-xl font-bold">{subscription.plan.name}</p>
            <p className="text-gray-600">
              ${subscription.plan.price} / {subscription.plan.billing_cycle}
            </p>
            <p className="mt-2 text-sm text-green-600">
              Status: {subscription.status}
            </p>
          </>
        ) : (
          <p>No active subscription</p>
        )}
      </div>

      {/* Plans */}
      <h2 className="text-xl font-semibold mb-4">Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {plans.map((plan) => {
          const isCurrent =
            subscription && subscription.plan._id === plan._id;

          return (
            <div
              key={plan._id}
              className={`bg-white p-6 rounded shadow ${
                isCurrent ? "ring-2 ring-blue-500" : ""
              }`}
            >
              <h3 className="text-lg font-bold mb-2">{plan.name}</h3>
              <p className="text-2xl font-bold mb-4">${plan.price}</p>
              <p className="text-gray-600 mb-4">{plan.billing_cycle}</p>

              <button
                onClick={() => handleSelectPlan(plan)}
                disabled={isCurrent}
                className={`w-full py-2 rounded ${
                  isCurrent
                    ? "bg-gray-400 text-white"
                    : "bg-blue-600 text-white"
                }`}
              >
                {isCurrent ? "Current Plan" : "Select Plan"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Invoices */}
      <h2 className="text-xl font-semibold mb-4">Invoices</h2>
      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Invoice #</th>
              <th className="p-4 text-left">Amount</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv._id} className="border-t">
                <td className="p-4">{inv.invoiceNumber}</td>
                <td className="p-4">=N={inv.amount}</td>
                <td className="p-4">{inv.status}</td>
                <td className="p-4">
                  {new Date(inv.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {showPayment && (
        <PaymentModal
          plan={selectedPlan}
          onClose={handleClosePayment}
        />

      )}
    </DashboardLayout>
  );
};

export default Billing;
