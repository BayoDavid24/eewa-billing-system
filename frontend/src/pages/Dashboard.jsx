import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";



const Dashboard = () => {

  
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [subscription, setSubscription] = useState(null);
  

  // Fetch Super Admin stats
  useEffect(() => {
    if (user?.role?.name === "Super Admin") {
      fetchStats();
      fetchSubscription();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const res = await api.get("/dashboard/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch dashboard stats", err);
    }
  };

  const fetchSubscription = async () => {
    try {
      const res = await api.get("/subscriptions/me");
      setSubscription(res.data);
    } catch (err) {
      console.error("Failed to fetch subscription", err);
    }
  };


  
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        {user?.role?.name === "Super Admin" && stats && (
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded shadow">
              <p className="text-gray-500">Total Users</p>
              <p className="text-2xl font-bold">{stats.users}</p>
            </div>

            <div className="bg-white p-6 rounded shadow">
              <p className="text-gray-500">Active Users</p>
              <p className="text-2xl font-bold">
                {stats.activeUsers}
              </p>
            </div>

            <div className="bg-white p-6 rounded shadow">
              <p className="text-gray-500">Active Subscriptions</p>
              <p className="text-2xl font-bold">
                {stats.activeSubscriptions}
              </p>
            </div>

            <div className="bg-white p-6 rounded shadow">
              <p className="text-gray-500">MRR</p>
              <p className="text-2xl font-bold">${stats.mrr}</p>
            </div>
          </div>
        )}


      {user?.role?.name !== "Super Admin" && (
        <p className="text-gray-600">
          Welcome back 👋
        </p>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
