import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Enrol() {
  const params = new URLSearchParams(window.location.search);
  const [course] = useState(params.get("course") || "Beginner");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch(`${API}/api/enrolments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, course }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setMessage(`✅ ${data.message}`);
      setName("");
      setEmail("");
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    }
  }

  return (
    <div>
      <h2>Enrol in {course}</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Course
          <input value={course} readOnly />
        </label>
        <button type="submit">Submit</button>
      </form>
      {message && <p style={{ marginTop: 12 }}>{message}</p>}
    </div>
  );
}
