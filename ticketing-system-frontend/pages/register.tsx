import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { Mail, Lock, User } from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:8080/api/auth/register", {
        email,
        password,
        role,
      });
      alert("Registered Successfully");
      router.push("/login");
    } catch (err: any) {
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#030014] px-4">
      <div
        className="
          w-full max-w-md
          p-8
          rounded-2xl
          bg-white/5
          border border-white/10
          backdrop-blur-md
          shadow-xl
        "
      >
        {/* Header */}
        <h2
          className="
            text-3xl font-bold text-center mb-2
            text-transparent bg-clip-text
            bg-gradient-to-r from-indigo-500 to-purple-600
          "
        >
          Create Account
        </h2>
        <p className="text-center text-slate-400 mb-6 text-sm">
          Register a new account to access the Ticketing System
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
            <input
              type="email"
              placeholder="Email address"
              required
              className="
                w-full pl-10 pr-3 py-2
                rounded-lg
                bg-white/10
                border border-white/10
                text-slate-200
                placeholder-slate-400
                focus:outline-none
                focus:border-indigo-500
              "
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              required
              className="
                w-full pl-10 pr-3 py-2
                rounded-lg
                bg-white/10
                border border-white/10
                text-slate-200
                placeholder-slate-400
                focus:outline-none
                focus:border-indigo-500
              "
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="relative">
            <User className="absolute left-3 top-3 text-slate-400" size={18} />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="
                w-full pl-10 pr-3 py-2
                rounded-lg
                bg-white/10
                border border-white/10
                text-slate-200
                focus:outline-none
                focus:border-indigo-500
              "
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
              <option value="SUPPORT_AGENT">SUPPORT_AGENT</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              w-full py-2 rounded-lg font-semibold text-white
              bg-gradient-to-r from-indigo-500 to-purple-600
              hover:opacity-90 transition
              disabled:opacity-50
            "
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </main>
  );
}
