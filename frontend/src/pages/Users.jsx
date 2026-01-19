import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";
import UserModal from "../components/UserModal";
import ConfirmModal from "../components/ConfirmModal";



const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [confirmOpen, setConfirmOpen] = useState(false);
const [userToDeactivate, setUserToDeactivate] = useState(null);


  const [showModal, setShowModal] = useState(false);
const [selectedUser, setSelectedUser] = useState(null);

const openCreateModal = () => {
  setSelectedUser(null);
  setShowModal(true);
};

const openEditModal = (user) => {
  setSelectedUser(user);
  setShowModal(true);
};

const closeModal = () => {
  setShowModal(false);
  setSelectedUser(null);
};

const handleSuccess = async () => {
  await fetchUsers();
  closeModal();
};

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);


  const confirmDeactivate = (user) => {
  setUserToDeactivate(user);
  setConfirmOpen(true);
};

const handleDeactivate = async () => {
  try {
    await api.put(`/users/${userToDeactivate._id}`, {
      status: "suspended",
    });

    setUsers((prev) =>
      prev.map((u) =>
        u._id === userToDeactivate._id
          ? { ...u, status: "suspended" }
          : u
      )
    );
  } catch (err) {
    console.error("Failed to deactivate user");
  } finally {
    setConfirmOpen(false);
    setUserToDeactivate(null);
  }
};


  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users</h1>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={openCreateModal}
        >
        Add User
      </button>

      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="bg-white shadow rounded overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Role</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-t">
                  <td className="p-4">{user.name}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">{user.role?.name || "—"}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        user.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 space-x-2">
                    <button
                      className="text-blue-600"
                      onClick={() => openEditModal(user)}
                    >
                      Edit
                    </button>

                    <button
                      className="text-red-600"
                      onClick={() => confirmDeactivate(user)}
                    >
                      Deactivate
                    </button>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
      )}

   <UserModal
  isOpen={showModal}
  user={selectedUser}
  onClose={closeModal}
  onSuccess={handleSuccess}
/>

<ConfirmModal
  isOpen={confirmOpen}
  title="Deactivate User"
  message={`Are you sure you want to deactivate ${userToDeactivate?.name}?`}
  confirmText="Deactivate"
  onCancel={() => setConfirmOpen(false)}
  onConfirm={handleDeactivate}
/>


    </DashboardLayout>
  

);


};


export default Users;
