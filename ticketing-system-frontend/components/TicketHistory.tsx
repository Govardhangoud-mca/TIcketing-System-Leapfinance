interface StatusHistory {
  status: string;
  changedAt: string;
}

export default function TicketHistory({ history }: { history: StatusHistory[] }) {
  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case "CLOSED":
        return "bg-red-200 text-red-800";
      case "PROGRESS":
        return "bg-yellow-200 text-yellow-800";
      case "RESOLVED":
        return "bg-green-200 text-green-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  if (!history || history.length === 0) {
    return (
      <div className="mt-4">
        <h4 className="text-white font-semibold mb-2">Ticket History</h4>
        <p className="text-gray-400 text-sm">No history available</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h4 className="text-white font-semibold mb-2">Ticket History</h4>
      <ul className="space-y-2">
        {history.map((h, i) => (
          <li
            key={i}
            className="bg-white/5 p-3 rounded flex items-center justify-between text-gray-300"
          >
            <span
              className={`px-2 py-1 rounded-full font-medium ${getStatusColor(
                h.status
              )}`}
            >
              {h.status.toUpperCase()}
            </span>
            <span className="text-sm text-gray-400">
              {new Date(h.changedAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
