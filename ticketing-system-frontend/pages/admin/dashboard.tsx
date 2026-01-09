import { useEffect, useState } from "react";
import { getRole } from "../../utils/auth";
import { useRouter } from "next/router";
import api from "../../utils/api";
import Navbar from "../../components/Navbar";
import { Users, TicketCheck } from "lucide-react";
import TicketHistory from "@/components/TicketHistory";

interface Ticket {
  id: number;
  title: string;
  status: string;
  statusHistory: {
    status: string;
    changedAt: string;
  }[];
}

export default function AdminDashboard() {
  const router = useRouter();
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalTickets, setTotalTickets] = useState(0);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    if (getRole() !== "ADMIN") {
      router.push("/login");
      return;
    }
    fetchStats();
    fetchTickets();
  }, []);

  // Fetch users and total tickets count
  const fetchStats = async () => {
    try {
      const usersRes = await api.get("/admin/users");
      setTotalUsers(usersRes.data.length);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  // Fetch all tickets for admin
  const fetchTickets = async () => {
    try {
      const res = await api.get("/tickets/admin/all"); // <-- correct API endpoint
      setTickets(res.data);
      setTotalTickets(res.data.length);
    } catch (err) {
      console.error("Failed to fetch tickets", err);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#030014] px-6 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            Admin Dashboard
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            System overview and administrative insights
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          <StatCard
            title="Total Users"
            value={totalUsers}
            icon={<Users size={30} />}
            accent="from-indigo-500 to-purple-600"
          />

          <StatCard
            title="Total Tickets"
            value={totalTickets}
            icon={<TicketCheck size={30} />}
            accent="from-emerald-500 to-teal-600"
          />
        </div>

        {/* Tickets Section */}
        <div className="max-w-5xl mx-auto space-y-6">
          <h3 className="text-xl font-semibold text-white mb-4">
            Ticket History Overview
          </h3>

          {tickets.length === 0 && (
            <p className="text-slate-400">No tickets available</p>
          )}

          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white/5 border border-white/10 rounded-xl p-5"
            >
              <h4 className="text-white font-semibold">
                #{ticket.id} — {ticket.title}
              </h4>

              <p className="text-sm text-slate-400 mt-1">
                Current Status: <b>{ticket.status}</b>
              </p>

              {/* Ticket History */}
              <TicketHistory history={ticket.statusHistory || []} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

/* Stat Card Component */
function StatCard({
  title,
  value,
  icon,
  accent,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  accent: string;
}) {
  return (
    <div className="relative p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col items-center text-center">
      <div
        className={`w-14 h-14 mb-4 rounded-lg flex items-center justify-center bg-gradient-to-br ${accent} text-white`}
      >
        {icon}
      </div>

      <h3 className="text-sm text-slate-400">{title}</h3>
      <p className="text-3xl font-bold text-white mt-1">{value}</p>
    </div>
  );
}
