"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getRole } from "../../utils/auth";
import api from "../../utils/api";
import Navbar from "../../components/Navbar";
import { Ticket as TicketIcon } from "lucide-react";

interface TicketType {
  id: number;
  title: string;
  status: string;
  priority?: string;
  assigneeEmail?: string;
  ownerEmail?: string;
}

export default function AgentDashboard() {
  const router = useRouter();

  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<TicketType[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const role = getRole();
    if (!role || role !== "SUPPORT_AGENT") {
      router.push("/login");
      return;
    }
    fetchAssignedTickets();
  }, []);

  const fetchAssignedTickets = async () => {
    try {
      const res = await api.get("/tickets/assigned");
      setTickets(res.data);
      setFilteredTickets(res.data);
    } catch (err) {
      console.error("Failed to fetch assigned tickets:", err);
    }
  };

  const openTicket = (id: number) => {
    router.push(`/agent/ticket/${id}`);
  };

  const applyFilters = (term: string, status: string) => {
    let data = [...tickets];

    if (term) {
      data = data.filter((t) =>
        t.title.toLowerCase().includes(term.toLowerCase())
      );
    }

    if (status) {
      data = data.filter((t) => t.status === status);
    }

    setFilteredTickets(data);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#030014] px-6 py-8">

        {/* HEADER */}
        <div className="mb-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            Support Agent Dashboard
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Tickets assigned by Admin
          </p>
        </div>

        {/* SEARCH & FILTER */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              applyFilters(e.target.value, statusFilter);
            }}
            className="p-3 rounded-lg w-full sm:w-1/3 bg-[#020617] border border-white/10 text-white"
          />

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              applyFilters(searchTerm, e.target.value);
            }}
            className="p-3 rounded-lg w-full sm:w-1/3 bg-[#020617] border border-white/10 text-white"
          >
            <option value="">All Status</option>
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </div>

        {/* TICKETS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTickets.length === 0 ? (
            <div className="text-slate-400 col-span-full p-6 rounded-xl bg-white/5 border border-white/10">
              No tickets found.
            </div>
          ) : (
            filteredTickets.map((t) => (
              <div
                key={t.id}
                onClick={() => openTicket(t.id)}
                className="cursor-pointer p-5 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition"
              >
                <div className="flex items-center gap-3 mb-2">
                  <TicketIcon className="text-indigo-400" size={20} />
                  <h3 className="font-semibold text-slate-200 text-lg">
                    {t.title}
                  </h3>
                </div>

                <p className="text-sm text-slate-400">
                  Status: <span className="capitalize">{t.status}</span>
                </p>
              </div>
            ))
          )}
        </div>
      </main>
    </>
  );
}
