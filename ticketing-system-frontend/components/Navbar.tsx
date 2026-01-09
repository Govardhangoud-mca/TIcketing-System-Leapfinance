"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getRole, logout } from "../utils/auth";
import { LogOut, LayoutDashboard, Ticket, Users, Headset } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(getRole());
  }, []);

  const handleLogout = () => {
  logout();

  // replace prevents going back to dashboard
  router.replace("/");
};


  return (
    <nav className="sticky top-0 z-50 bg-[#030014]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center">
      <div className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
        Ticketing System
      </div>

      <div className="flex items-center gap-4">
        {role === "USER" && (
          <>
            <NavLink href="/user/dashboard" icon={<LayoutDashboard size={18} />}>
              Dashboard 
            </NavLink>
            <NavLink href="/user/create-ticket" icon={<Ticket size={18} />}>
              Create Ticket
            </NavLink>
          </>
        )}

        {role === "ADMIN" && (
          <>
            <NavLink href="/admin/dashboard" icon={<LayoutDashboard size={18} />}>
              Admin Dashboard
            </NavLink>
            <NavLink href="/admin/tickets" icon={<Ticket size={18} />}>
              Tickets
            </NavLink>
            <NavLink href="/admin/users" icon={<Users size={18} />}>
              Users
            </NavLink>
          </>
        )}

        {role === "SUPPORT_AGENT" && (
          <NavLink href="/agent/dashboard" icon={<Headset size={18} />}>
            Agent Dashboard
          </NavLink>
        )}

        {role && (
          <button
            onClick={handleLogout}
            className="ml-4 flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-red-500/20 hover:border-red-500/40 transition-all duration-300"
          >
            <LogOut size={16} />
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

function NavLink({ href, icon, children }: any) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg text-slate-300 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300"
    >
      {icon}
      {children}
    </Link>
  );
}
