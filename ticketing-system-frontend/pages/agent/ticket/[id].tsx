"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import api from "../../../utils/api";
import { getRole, getToken } from "../../../utils/auth"; // getToken added
import Navbar from "../../../components/Navbar";
import {
  Download,
  Paperclip,
  Star,
  MessageSquare,
} from "lucide-react";

interface StatusUpdate {
  status: string;
  updatedAt: string;
}

const API_BASE_URL = "http://localhost:8080/api/attachments";

export default function AgentTicketDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [ticket, setTicket] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState<any>(null);
  const [statusTimeline, setStatusTimeline] = useState<StatusUpdate[]>([]);

  const statusSteps = ["CREATED", "IN_PROGRESS", "RESOLVED", "CLOSED"];
  const currentIndex = ticket ? statusSteps.indexOf(ticket.status) : -1;

  useEffect(() => {
    if (!router.isReady || !id) return;

    if (getRole() !== "SUPPORT_AGENT") {
      router.replace("/login");
      return;
    }

    fetchAll();
  }, [router.isReady, id]);

  const fetchAll = async () => {
    await Promise.all([
      fetchTicket(),
      fetchComments(),
      fetchAttachments(),
      fetchRating(),
    ]);
    setLoading(false);
  };

  const fetchTicket = async () => {
    const res = await api.get(`/tickets/${id}`);
    setTicket(res.data);
    setStatusTimeline(res.data.statusHistory || []);
  };

  const fetchComments = async () => {
    const res = await api.get(`/comments/${id}`);
    setComments(res.data);
  };

  const fetchAttachments = async () => {
    const res = await api.get(`/attachments/ticket/${id}`);
    setAttachments(res.data);
  };

  const fetchRating = async () => {
    try {
      const res = await api.get(`/ratings/ticket/${id}`);
      setRating(res.data);
    } catch {
      setRating(null);
    }
  };

  const addComment = async () => {
    if (!newComment.trim()) return;
    await api.post(`/comments/${id}?content=${newComment}`);
    setNewComment("");
    fetchComments();
  };

  const updateStatus = async (status: string) => {
    await api.put(`/tickets/${id}/status?status=${status}`);
    fetchTicket();
  };

  // ✅ ATTACHMENT ACTIONS WITH JWT TOKEN
  const viewAttachment = async (attachmentId: number) => {
    const token = getToken();
    const res = await fetch(`${API_BASE_URL}/${attachmentId}/preview`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  const downloadAttachment = async (attachmentId: number) => {
    const token = getToken();
    const res = await fetch(`${API_BASE_URL}/${attachmentId}/download`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "file"; // optional: get filename from headers if needed
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (loading) return <p className="p-6 text-white">Loading...</p>;
  if (!ticket) return <p className="p-6 text-red-500">Ticket not found</p>;

  const isClosed = ticket.status === "CLOSED";

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#030014] px-6 py-10 text-white">
        {/* HEADER */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold">{ticket.title}</h2>
          <p className="text-slate-400 mt-1">{ticket.description}</p>
          <p className="mt-2 text-sm">
            Status:{" "}
            <span className="text-indigo-400">{ticket.status}</span>
          </p>
        </div>

        {/* STATUS TIMELINE */}
        <div className="bg-white/5 p-4 rounded-xl mb-6">
          {statusSteps.map((step, index) => {
            const entry = statusTimeline.find((s) => s.status === step);
            return (
              <div key={step} className="flex justify-between text-sm mb-2">
                <span
                  className={index <= currentIndex ? "text-green-400" : "text-slate-400"}
                >
                  {step.replace("_", " ")}
                </span>
                {entry && (
                  <span className="text-xs text-slate-500">
                    {new Date(entry.updatedAt).toLocaleString()}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* STATUS UPDATE */}
        {!isClosed && (
          <div className="bg-white/5 p-4 rounded-xl mb-6">
            <h3 className="font-semibold mb-3">Update Ticket Status</h3>

            <div className="flex gap-3 flex-wrap">
              {["IN_PROGRESS", "RESOLVED", "CLOSED"].map((s) => (
                <button
                  key={s}
                  onClick={() => updateStatus(s)}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm"
                >
                  {s.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* USER RATING */}
        {rating && (
          <div className="bg-white/5 p-4 rounded-xl mb-6">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Star size={18} className="text-yellow-400" />
              User Rating
            </h3>

            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={20}
                  fill={s <= rating.rating ? "#facc15" : "none"}
                  className={s <= rating.rating ? "text-yellow-400" : "text-gray-600"}
                />
              ))}
            </div>

            {rating.feedback && (
              <p className="text-sm text-slate-300 mb-2">“{rating.feedback}”</p>
            )}
          </div>
        )}

        {/* ATTACHMENTS */}
        <div className="bg-white/5 p-4 rounded-xl mb-6">
          <h3 className="font-semibold flex items-center gap-2 mb-3">
            <Paperclip size={18} /> Attachments
          </h3>

          {attachments.length === 0 ? (
            <p className="text-slate-400 text-sm">No files uploaded</p>
          ) : (
            <ul className="space-y-2">
              {attachments.map((file) => (
                <li
                  key={file.id}
                  className="flex justify-between items-center bg-[#020617] p-3 rounded-lg"
                >
                  <span className="text-sm truncate max-w-[220px]">{file.fileName}</span>

                  <div className="flex gap-4">
                    <button
                      onClick={() => viewAttachment(file.id)}
                      className="text-green-400 hover:text-green-300 text-sm"
                    >
                      View
                    </button>

                    <button
                      onClick={() => downloadAttachment(file.id)}
                      className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 text-sm"
                    >
                      <Download size={16} />
                      Download
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* COMMENTS */}
        <div className="bg-white/5 p-4 rounded-xl">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <MessageSquare size={18} /> Conversation
          </h3>

          <div className="space-y-3 mb-4">
            {comments.map((c) => (
              <div key={c.id} className="bg-[#020617] p-3 rounded-lg">
                <p className="text-sm">{c.content}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {c.authorEmail} • {new Date(c.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          {!isClosed && (
            <>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Reply to user..."
                className="w-full p-3 rounded-lg bg-[#020617] border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              <button
                onClick={addComment}
                className="mt-3 px-5 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700"
              >
                Send Reply
              </button>
            </>
          )}
        </div>
      </main>
    </>
  );
}
