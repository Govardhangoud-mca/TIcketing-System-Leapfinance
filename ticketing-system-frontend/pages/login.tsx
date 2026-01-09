import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import {jwtDecode}  from "jwt-decode";
import { Mail, Lock } from "lucide-react";

interface JwtPayload {
  sub: string;
  role: string;
  iat: number;
  exp: number;
}

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      const token = res.data.token;
      if (!token) {
        alert("Token not received");
        setLoading(false);
        return;
      }

      const decoded: JwtPayload = jwtDecode(token);
      const role = (decoded as any).role || "USER";

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      if (role === "USER") router.push("/user/dashboard");
      else if (role === "ADMIN") router.push("/admin/dashboard");
      else if (role === "SUPPORT_AGENT") router.push("/agent/dashboard");
      else alert("Unknown role");
    } catch (err) {
      alert("Invalid email or password");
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
          Welcome Back
        </h2>
        <p className="text-center text-slate-400 mb-6 text-sm">
          Login to your Ticketing System
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleLogin}>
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
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-4 text-center text-slate-400 text-sm">
          Don't have an account?{" "}
          <span
            className="text-indigo-500 hover:underline cursor-pointer"
            onClick={() => router.push("/register")}
          >
            Register here
          </span>
        </p>
      </div>
    </main>
  );
}
