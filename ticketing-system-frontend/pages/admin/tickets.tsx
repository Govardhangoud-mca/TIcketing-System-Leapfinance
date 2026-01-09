import { useEffect, useState } from "react";
import api from "../../utils/api";
import Navbar from "../../components/Navbar";
import { UserPlus } from "lucide-react";

export default function AdminTicketPro() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [agentEmailMap, setAgentEmailMap] = useState<{ [key: number]: string }>({});
  const [statusMap, setStatusMap] = useState<{ [key: number]: string }>({});
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    fetchTickets();
  }, []);

  // ✅ BACKEND DTO MATCH (TicketResponse)
  const normalizeTicket = (t: any) => ({
    ...t,
    assignedAgentEmail: t.assigneeEmail ?? "Not Assigned",
  });

  const fetchTickets = async () => {
    try {
      const res = await api.get(`/tickets/search?title=${search}`);
      const normalized = res.data.map(normalizeTicket);

      setTickets(normalized);

      const aMap: any = {};
      const sMap: any = {};

      normalized.forEach((t: any) => {
        aMap[t.id] = t.assignedAgentEmail === "Not Assigned" ? "" : t.assignedAgentEmail;
        sMap[t.id] = t.status;
      });

      setAgentEmailMap(aMap);
      setStatusMap(sMap);
    } catch (err) {
      console.error("Failed to fetch tickets", err);
    }
  };

  const assignAgent = async (id: number) => {
    const email = agentEmailMap[id];
    if (!email) {
      alert("Agent email required");
      return;
    }

    try {
      await api.put(`/tickets/${id}/assign?agentEmail=${email}`);
      alert("✅ Agent assigned successfully");
      fetchTickets();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to assign agent");
    }
  };

  const updateStatus = async (id: number) => {
    try {
      await api.put(`/tickets/${id}/status?status=${statusMap[id]}`);
      fetchTickets();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to update status");
    }
  };

  const visibleTickets = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) &&
      (filterStatus ? t.status === filterStatus : true)
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#030014] px-6 py-8">
        <h2 className="text-4xl font-bold text-white mb-4">All Tickets</h2>

        {/* Search & Filter */}
        <div className="flex gap-3 mb-6">
          <input
            placeholder="Search title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded bg-white/10 text-white flex-1"
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded bg-white/10 text-white"
          >
            <option value="">ALL</option>
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="CLOSED">CLOSED</option>
          </select>

          <button
            onClick={fetchTickets}
            className="bg-indigo-600 px-4 rounded text-white"
          >
            Apply
          </button>
        </div>

        {visibleTickets.map((t) => (
          <div key={t.id} className="bg-white/5 p-5 rounded mb-4">
            <h3 className="text-white font-semibold">{t.title}</h3>

            <p className="text-gray-400">Status: {t.status}</p>

            <p className="text-gray-400">
              Assigned Agent: <b>{t.assignedAgentEmail}</b>
            </p>

            <div className="flex gap-2 mt-3">
              <input
                placeholder="Agent email"
                value={agentEmailMap[t.id]}
                onChange={(e) =>
                  setAgentEmailMap({
                    ...agentEmailMap,
                    [t.id]: e.target.value,
                  })
                }
                className="px-3 py-1 rounded bg-white/10 text-white"
              />

              <button
                onClick={() => assignAgent(t.id)}
                className="bg-purple-600 px-3 rounded text-white"
              >
                <UserPlus size={16} />
              </button>

              <select
                value={statusMap[t.id]}
                onChange={(e) =>
                  setStatusMap({
                    ...statusMap,
                    [t.id]: e.target.value,
                  })
                }
                className="bg-white/10 px-3 rounded text-white"
              >
                <option>OPEN</option>
                <option>IN_PROGRESS</option>
                <option>RESOLVED</option>
                <option>CLOSED</option>
              </select>

              <button
                onClick={() => updateStatus(t.id)}
                className="bg-green-600 px-3 rounded text-white"
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </main>
    </>
  );
}
