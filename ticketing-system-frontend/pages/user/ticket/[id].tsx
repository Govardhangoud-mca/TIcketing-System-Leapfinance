import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import api from "../../../utils/api";
import { getRole } from "@/utils/auth";
import Navbar from "../../../components/Navbar";
import { Star } from "lucide-react";

export default function UserTicketDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [ticket, setTicket] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  // ✅ MAIN FIX: router.isReady (WHITE PAGE ISSUE)
  useEffect(() => {
    if (!router.isReady) return;

    if (getRole() !== "USER") {
      router.replace("/login");
      return;
    }

    if (id) {
      fetchTicket();
      fetchComments();
      fetchAttachments();
    }
  }, [router.isReady, id]);

  // ================= FETCH TICKET =================
  const fetchTicket = async () => {
    try {
      const res = await api.get(`/tickets/${id}`);
      const t = res.data;

      setTicket({
        ...t,
        assignedAgentEmail: t.assigneeEmail || "Not Assigned",
      });

      setShowRating(t.status === "CLOSED");
    } catch (err) {
      console.error(err);
      alert("Failed to load ticket");
    }
  };

  // ================= FETCH COMMENTS =================
  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/${id}`);
      setComments(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setComments([]);
    }
  };

  // ================= FETCH ATTACHMENTS =================
  const fetchAttachments = async () => {
    try {
      const res = await api.get(`/attachments/ticket/${id}`);
      setAttachments(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setAttachments([]);
    }
  };

  // ================= ADD COMMENT =================
  const addComment = async () => {
    if (!content.trim()) return;

    try {
      await api.post(`/comments/${id}`, null, {
        params: { content },
      });
      setContent("");
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  // ================= UPLOAD FILE =================
  const uploadFile = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      await api.post(`/attachments/${id}`, formData);
      setFile(null);
      fetchAttachments();
    } catch (err) {
      console.error(err);
    }
  };

  // ================= SUBMIT RATING =================
  const submitRating = async () => {
    if (!rating) return alert("Please select rating");

    try {
      await api.post(`/ratings/${id}`, null, {
        params: { rating, feedback },
      });
      setShowRating(false);
      alert("Thanks for your feedback!");
    } catch (err) {
      console.error(err);
    }
  };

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

  if (!ticket) {
    return (
      <>
        <Navbar />
        <p className="text-white p-6">Loading...</p>
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* ⭐ RATING POPUP */}
      {showRating && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-[#0b0b1a] p-6 rounded-xl w-full max-w-md border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              Rate Your Support Experience
            </h3>

            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={30}
                  className={`cursor-pointer ${
                    rating >= s ? "text-yellow-400" : "text-gray-600"
                  }`}
                  onClick={() => setRating(s)}
                  fill={rating >= s ? "#facc15" : "none"}
                />
              ))}
            </div>

            <textarea
              placeholder="Optional feedback"
              className="w-full bg-black/40 border border-white/10 rounded p-2 text-white mb-4"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />

            <button
              onClick={submitRating}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {/* ================= MAIN ================= */}
      <main className="min-h-screen bg-[#030014] px-6 py-10">
        <div className="max-w-4xl mx-auto bg-white/5 p-6 rounded-xl border border-white/10">
          {/* 🔙 BACK BUTTON */}
          <button
            onClick={() => router.back()}
            className="mb-4 text-indigo-400 underline"
          >
            ← Back
          </button>

          <h2 className="text-3xl font-bold text-white">{ticket.title}</h2>
          <p className="mt-2 text-gray-300">{ticket.description}</p>

          <div className="flex gap-3 mt-4 items-center">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(
                ticket.status
              )}`}
            >
              {ticket.status}
            </span>
            <span className="text-sm text-gray-400">
              Agent: {ticket.assignedAgentEmail}
            </span>
          </div>

          {/* ATTACHMENTS */}
          <h3 className="text-lg font-semibold text-white mt-6">Attachments</h3>

          <div className="flex gap-3 mt-2">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="text-white"
            />
            <button
              onClick={uploadFile}
              className="px-4 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded"
            >
              Upload
            </button>
          </div>

          <ul className="mt-3 space-y-1">
            {attachments.map((a) => (
              <li key={a.id}>
                <a
                  href={`${process.env.NEXT_PUBLIC_API_URL}/attachments/${a.id}/download`}
                  className="text-indigo-400 underline"
                  target="_blank"
                >
                  {a.fileName}
                </a>
              </li>
            ))}
          </ul>

          {/* COMMENTS */}
          <h3 className="text-lg font-semibold text-white mt-6">Comments</h3>

          <div className="space-y-3 mt-3">
            {comments.map((c) => (
              <div
                key={c.id}
                className="bg-black/40 p-3 rounded-lg border border-white/10"
              >
                <div className="flex justify-between text-sm text-gray-400">
                  <b>{c.authorEmail}</b>
                  <span>{new Date(c.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-1 text-gray-300">{c.content}</p>
              </div>
            ))}
          </div>

          {/* COMMENT INPUT + SUBMIT */}
          <div className="flex gap-2 mt-4">
            <input
              className="flex-1 bg-black/40 border border-white/10 p-2 rounded text-white"
              placeholder="Add comment"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <button
              onClick={addComment}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
            >
              Submit
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
