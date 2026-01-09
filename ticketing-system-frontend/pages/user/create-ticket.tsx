import { useState } from "react";
import api from "../../utils/api";
import Navbar from "../../components/Navbar";
import { useRouter } from "next/router";

export default function CreateTicket() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const router = useRouter();

  const submit = async () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("priority", priority);

      await api.post("/tickets", formData);

      alert("Ticket created successfully");
      router.push("/user/dashboard");
    } catch (err) {
      console.error(err);
      alert("Failed to create ticket");
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#030014] flex justify-center items-center px-4">
        <div className="w-full max-w-xl bg-white/5 p-6 rounded-xl border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Create Support Ticket</h2>

          <input
            className="w-full mb-3 p-3 rounded bg-black/40 text-white"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full mb-3 p-3 rounded bg-black/40 text-white"
            placeholder="Description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="w-full mb-3 p-3 rounded bg-black/40 text-white"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>

          <button
            onClick={submit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded"
          >
            Submit Ticket
          </button>
        </div>
      </main>
    </>
  );
}
