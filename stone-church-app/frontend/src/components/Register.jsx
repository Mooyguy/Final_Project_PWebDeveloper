import { useEffect, useState } from "react";
import axios from "axios";
import Slider from "./Slider";

const API = "http://localhost:3001";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [searchId, setSearchId] = useState("");
  const [found, setFound] = useState(null);

  // Format phone to (+1)431-431-4321 as user types
  const formatPhone = (value) => {
    const digits = (value || "").replace(/\D/g, "");
    // Ensure starts with country code 1
    let cc = "1";
    let rest = digits;
    if (digits.startsWith("1")) {
      cc = "1";
      rest = digits.slice(1);
    } else if (digits.length > 0) {
      // If user typed country code differently, keep first digit as part of area code
      rest = digits; // default to assuming they didn't enter cc
    }
    const area = rest.slice(0, 3);
    const part1 = rest.slice(3, 6);
    const part2 = rest.slice(6, 10);
    let out = "";
    if (rest.length === 0) {
      out = `(+${cc})`;
    } else if (rest.length <= 3) {
      out = `(+${cc})${area}`;
    } else if (rest.length <= 6) {
      out = `(+${cc})${area}-${part1}`;
    } else {
      out = `(+${cc})${area}-${part1}-${part2}`;
    }
    return out;
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");
    try {
      // Normalize phone to digits with country code before submitting
      const phoneDigits = form.phone.replace(/\D/g, "");
      const normalizedPhone = phoneDigits.startsWith("1")
        ? `(+1)${phoneDigits.slice(1, 4)}-${phoneDigits.slice(
            4,
            7
          )}-${phoneDigits.slice(7, 11)}`
        : form.phone; // fallback to provided
      const payload = { ...form, phone: normalizedPhone };
      const { data } = await axios.post(`${API}/register`, payload);
      setStatus(`Registered successfully. Your ID: ${data.member.id}`);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.error || "Submit failed";
      setStatus(msg);
    }
  };

  const search = async (e) => {
    e.preventDefault();
    setFound(null);
    const id = searchId.trim();
    if (!id) {
      setStatus("Please enter a Member ID");
      return;
    }
    setStatus("Searching...");
    try {
      const { data } = await axios.get(`${API}/members/${id}`);
      setFound(data);
      setStatus("Member found");
    } catch (err) {
      console.error(err);
      setStatus("Member not found");
    }
  };

  return (
    <section>
      <Slider
        slides={[
          {
            id: "m1",
            title: "Membership",
            subtitle: "Join our church family",
            bg: "#1f2937",
          },
          {
            id: "m2",
            title: "Stay Connected",
            subtitle: "We’d love to know you",
            bg: "#4b5563",
          },
        ]}
      />
      <h2>Membership Registration</h2>
      <form
        onSubmit={submit}
        style={{ display: "grid", gap: "0.5rem", maxWidth: 400 }}
      >
        <input
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <input
          placeholder="(+1)431-294-4005"
          value={form.phone}
          onChange={(e) =>
            setForm((f) => ({ ...f, phone: formatPhone(e.target.value) }))
          }
        />
        <textarea
          placeholder="Message (optional)"
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
        />
        <button className="btn btn-primary" type="button" onClick={submit}>
          Register
        </button>
        <small>{status}</small>
      </form>

      <h3 style={{ marginTop: "1rem" }}>Find Your Membership</h3>
      <form
        onSubmit={search}
        style={{ display: "flex", gap: "0.5rem", maxWidth: 400 }}
      >
        <input
          placeholder="Enter your Member ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {found && (
        <div style={{ marginTop: "0.5rem" }}>
          <strong>{found.name}</strong> — {found.email}{" "}
          {found.phone ? `(${found.phone})` : ""}
        </div>
      )}
    </section>
  );
}
