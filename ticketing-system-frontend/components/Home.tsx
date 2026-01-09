"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import { getRole } from "../utils/auth";
import { Ticket, User, Shield } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const role = getRole();

    // 🔁 Auto-redirect logged users
    if (role === "USER") router.replace("/user");
    if (role === "SUPPORT_AGENT") router.replace("/agent/dashboard");
    if (role === "ADMIN") router.replace("/admin/dashboard");
  }, []);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#030014] flex items-center justify-center px-6">
        <div className="max-w-5xl w-full text-center">
          {/* 🌟 HERO */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            Ticketing Support System
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Raise tickets, track progress, and resolve issues faster with our
            smart support platform.
          </p>

          {/* 🔘 ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">
            <button
              onClick={() => router.push("/login")}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-lg shadow-lg transition"
            >
              Login
            </button>

            <button
              onClick={() => router.push("/register")}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl text-lg border border-white/10 transition"
            >
              Register
            </button>
          </div>

          {/* 🧩 ROLE CARDS */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {/* USER */}
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-indigo-500 transition">
              <User className="mx-auto text-indigo-400" size={40} />
              <h3 className="text-xl font-semibold text-white mt-4">User</h3>
              <p className="text-gray-400 text-sm mt-2">
                Create tickets, upload files, track status and rate support.
              </p>
            </div>

            {/* AGENT */}
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-indigo-500 transition">
              <Ticket className="mx-auto text-purple-400" size={40} />
              <h3 className="text-xl font-semibold text-white mt-4">
                Support Agent
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Handle assigned tickets, update status and respond to users.
              </p>
            </div>

            {/* ADMIN */}
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-indigo-500 transition">
              <Shield className="mx-auto text-pink-400" size={40} />
              <h3 className="text-xl font-semibold text-white mt-4">Admin</h3>
              <p className="text-gray-400 text-sm mt-2">
                Manage users, assign tickets and monitor the entire system.
              </p>
            </div>
          </div>

          {/* 🔻 FOOTER */}
          <p className="text-gray-500 text-sm mt-16">
            © {new Date().getFullYear()} Ticketing System • Built with ❤️
          </p>
        </div>
      </main>
    </>
  );
}
