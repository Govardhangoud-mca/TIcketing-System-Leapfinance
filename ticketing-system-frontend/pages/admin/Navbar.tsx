import { useRouter } from "next/router";
import { getRole } from "@/utils/auth";
import {
  LogOut,
  LayoutDashboard,
  Ticket,
  Users,
  Headset
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const role = getRole();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  const goHome = () => {
    if (role === "ADMIN") router.push("/admin/dashboard");
    else if (role === "USER") router.push("/user/dashboard");
    else if (role === "SUPPORT_AGENT") router.push("/agent/dashboard");
  };

  return (
    <nav
      className="
        sticky top-0 z-50
        bg-[#030014]/80
        backdrop-blur-xl
        border-b border-white/10
        px-6 py-4
        flex justify-between items-center
      "
    >
      {/* Logo */}
      <div
        onClick={goHome}
        className="
          cursor-pointer
          text-xl md:text-2xl font-bold
          text-transparent bg-clip-text
          bg-gradient-to-r from-indigo-500 to-purple-600
        "
      >
        Ticketing System
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {role === "ADMIN" && (
          <>
            <NavButton onClick={() => router.push("/admin/dashboard")} icon={<LayoutDashboard size={18} />}>
              Dashboard
            </NavButton>
            <NavButton onClick={() => router.push("/admin/tickets")} icon={<Ticket size={18} />}>
              Tickets
            </NavButton>
            <NavButton onClick={() => router.push("/admin/users")} icon={<Users size={18} />}>
              Users
            </NavButton>
          </>
        )}

        {role === "USER" && (
          <>
            <NavButton onClick={() => router.push("/user/dashboard")} icon={<LayoutDashboard size={18} />}>
              Dashboard
            </NavButton>
            <NavButton onClick={() => router.push("/user/create-ticket")} icon={<Ticket size={18} />}>
              Create Ticket
            </NavButton>
          </>
        )}

        {role === "SUPPORT_AGENT" && (
          <NavButton onClick={() => router.push("/agent/dashboard")} icon={<Headset size={18} />}>
            Dashboard
          </NavButton>
        )}

        {/* Logout */}
        <button
          onClick={logout}
          className="
            ml-3
            flex items-center gap-2
            px-4 py-2
            text-sm font-medium
            rounded-lg
            bg-white/5
            border border-white/10
            text-slate-300
            hover:text-white
            hover:bg-red-500/20
            hover:border-red-500/40
            transition-all duration-300
          "
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </nav>
  );
}

/* Reusable nav button */
function NavButton({
  onClick,
  icon,
  children,
}: {
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="
        flex items-center gap-2
        px-4 py-2
        text-sm font-medium
        rounded-lg
        bg-white/5
        border border-white/10
        text-slate-300
        hover:text-white
        hover:bg-white/10
        hover:border-purple-500/30
        transition-all duration-300
      "
    >
      {icon}
      {children}
    </button>
  );
}
