import api from "../services/api";

const PaymentModal = ({ plan, onClose }) => {
  const handleSubscribe = async () => {
    await api.post("/subscriptions", { planId: plan._id });
    onClose(true); // indicate success
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Confirm Subscription</h2>

        <div className="border p-4 rounded mb-4">
          <p className="font-semibold">{plan.name} Plan</p>
          <p className="text-gray-600">
            ${plan.price} / {plan.billing_cycle}
          </p>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubscribe}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Confirm Subscription
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
