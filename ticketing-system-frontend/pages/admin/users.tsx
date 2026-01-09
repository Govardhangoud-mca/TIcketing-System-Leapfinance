import { useEffect, useState } from "react";
import api from "../../utils/api";
import Navbar from "../../components/Navbar";
import { Users as UsersIcon, Shield, Trash2, Plus } from "lucide-react";

interface UserType {
  id: number;
  email: string;
  role: string;
}

export default function AdminUsersPro() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState("USER");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch users");
    }
  };

  const addUser = async () => {
    if (!newEmail || !newPassword) {
      alert("Please provide email and password");
      return;
    }
    try {
      await api.post("/admin/users", {
        email: newEmail,
        password: newPassword,
        role: newRole,
      });
      alert("User added successfully");
      setNewEmail("");
      setNewPassword("");
      setNewRole("USER");
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to add user");
    }
  };

  const deleteUser = async (id: number) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/admin/users/${id}`);
      alert("User deleted successfully");
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  const updateRole = async (id: number, role: string) => {
    try {
      await api.put(`/admin/users/${id}/role?role=${role}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to update role");
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#030014] px-6 py-8">
        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text from-indigo-500 to-purple-600 bg-gradient-to-r mb-6">
          User Management
        </h2>
        <p className="text-slate-400 mb-4">
          Add, remove, or update roles for system users
        </p>

        {/* Add New User */}
        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <input
            placeholder="Email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 flex-1"
          />
          <input
            placeholder="Password"
            value={newPassword}
            type="password"
            onChange={(e) => setNewPassword(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 flex-1"
          />
          <select
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200"
          >
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
            <option value="SUPPORT_AGENT">SUPPORT_AGENT</option>
          </select>
          <button
            onClick={addUser}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white hover:opacity-90 transition-all"
          >
            <Plus size={16} /> Add User
          </button>
        </div>

        {/* User List */}
        <div className="space-y-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-all hover:bg-white/10 hover:border-purple-500/30"
            >
              {/* User Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                  <UsersIcon size={18} />
                </div>
                <span className="text-slate-200 font-medium">{u.email}</span>
              </div>

              {/* Role and Actions */}
              <div className="flex items-center gap-2">
                <select
                  value={u.role}
                  onChange={(e) => updateRole(u.id, e.target.value)}
                  className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                >
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                  <option value="SUPPORT_AGENT">SUPPORT_AGENT</option>
                </select>
                <button
                  onClick={() => deleteUser(u.id)}
                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-red-500 text-white hover:opacity-90 transition-all"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
