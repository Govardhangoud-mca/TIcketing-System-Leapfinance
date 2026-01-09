import { useEffect, useState } from "react";
import api from "../../utils/api";
import { getRole } from "../../utils/auth";
import { useRouter } from "next/router";
import Navbar from "../../components/Navbar";

/* ================= TIME HELPERS (UPDATED ONLY) ================= */

// TOP RIGHT → exact time
const formatTime = (dateStr?: string) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

// BOTTOM RIGHT → min ago / hr ago / days ago
const formatTimeAgo = (createdAt: any) => {
  if (!createdAt) return "";

  const date = new Date(createdAt);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / (1000 * 60));
  const diffHr = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHr / 24);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHr < 24) return `${diffHr} hrs ago`;
  if (diffDays === 1) return "Yesterday";

  return `${diffDays} days ago`;
};

/* ================= STATUS COLOR (UNCHANGED) ================= */

const statusColor = (status: string) => {
  switch (status) {
    case "OPEN":
      return "bg-blue-500/20 text-blue-400";
    case "IN_PROGRESS":
      return "bg-yellow-500/20 text-yellow-400";
    case "RESOLVED":
      return "bg-green-500/20 text-green-400";
    case "CLOSED":
      return "bg-red-500/20 text-red-400";
    default:
      return "bg-gray-500/20 text-gray-400";
  }
};

export default function UserDashboard() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const router = useRouter();

  useEffect(() => {
    if (getRole() !== "USER") {
      router.replace("/login");
      return;
    }
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await api.get("/tickets/my");
      console.log("TICKETS RESPONSE 👉", res.data);
      setTickets(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch tickets failed", err);
      setTickets([]);
    }
  };

  const filteredTickets = tickets.filter((t) => {
    const matchesSearch =
      t?.title?.toLowerCase().includes(search.toLowerCase()) ?? false;
    const matchesStatus =
      statusFilter === "ALL" || t?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#030014] px-6 py-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between mb-6">
            <h2 className="text-3xl font-bold text-white">My Tickets</h2>
            <button
              onClick={() => router.push("/user/create-ticket")}
              className="bg-indigo-600 px-4 py-2 rounded text-white"
            >
              New Ticket
            </button>
          </div>

          <div className="flex justify-center mb-6">
            <div className="flex gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
              <input
                type="text"
                placeholder="Search ticket..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-3 py-1 text-sm rounded bg-transparent border border-white/20 text-white outline-none w-40"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1 text-sm rounded bg-transparent border border-white/20 text-white outline-none"
              >
                <option value="ALL">All</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
          </div>

          {filteredTickets.length === 0 ? (
            <p className="text-gray-400 text-center">No tickets found.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredTickets.map((t) => (
                <div
                  key={t.id}
                  onClick={() => router.push(`/user/ticket/${t.id}`)}
                  className="relative cursor-pointer bg-white/5 p-4 rounded border border-white/10 hover:border-indigo-500 transition"
                >
                  <h3 className="text-white font-semibold">{t.title}</h3>

                  <p
                    className={`text-sm font-medium px-2 py-1 rounded inline-block ${statusColor(
                      t.status
                    )}`}
                  >
                    {t.status}
                  </p>

                  {/* TOP RIGHT – EXACT TIME */}
                  <span className="absolute right-4 top-4 text-gray-400 text-xs">
                    {formatTime(t.createdAt)}
                  </span>

                  {/* BOTTOM RIGHT – RELATIVE TIME */}
                  <span className="absolute right-4 bottom-2 text-gray-500 text-xs">
                    {formatTimeAgo(t.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
