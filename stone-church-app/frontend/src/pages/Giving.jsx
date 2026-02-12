import { useState } from "react";
import axios from "axios";
import Slider from "../components/Slider";

const API = "http://localhost:3001";

export default function Giving() {
  const [form, setForm] = useState({
    nameOnCard: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    amount: "",
  });
  const [status, setStatus] = useState("");

  // Format helpers for better input UX
  const formatCardNumber = (value) => {
    const digits = (value || "").replace(/\D/g, "").slice(0, 19);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    return parts.join(" ");
  };

  const formatExpiry = (value) => {
    const digits = (value || "").replace(/\D/g, "").slice(0, 6); // support MMYY or MMYYYY
    if (digits.length <= 2) return digits; // M, MM
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`; // MM/YY
    return `${digits.slice(0, 2)}/${digits.slice(2, 6)}`; // MM/YYYY (partial as typed)
  };

  const formatCVV = (value) => (value || "").replace(/\D/g, "").slice(0, 4);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");
    try {
      // normalize formatted inputs before sending to backend
      const cleanNumber = form.cardNumber.replace(/\s+/g, "");
      const cleanExpiry = form.expiry.replace(/\//g, "");
      const payload = {
        ...form,
        cardNumber: cleanNumber,
        expiry: cleanExpiry,
        amount: form.amount ? Number(form.amount) : undefined,
      };
      const { data } = await axios.post(`${API}/payments`, payload);
      setStatus(`Payment saved (ID: ${data.payment.id})`);
      setForm({
        nameOnCard: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
        amount: "",
      });
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.error || "Payment failed";
      setStatus(msg);
    }
  };

  return (
    <section>
      <Slider
        slides={[
          {
            id: "g1",
            title: "Giving",
            subtitle: "Thank you for your generosity",
            bg: "#1f2937",
          },
          {
            id: "g2",
            title: "Ways to Give",
            subtitle: "Online, e-Transfer, in person",
            bg: "#374151",
          },
        ]}
      />
      <h2>Giving</h2>
      <p>
        Your generosity supports our mission. You can give during services or
        online via your bank app using Interac e-Transfer to
        give@stonechurch.ca.
      </p>
      <h3>Give by Card (Demo)</h3>
      <form
        onSubmit={submit}
        style={{ display: "grid", gap: "0.5rem", maxWidth: 420 }}
      >
        <input
          placeholder="Name on card"
          value={form.nameOnCard}
          onChange={(e) =>
            setForm((f) => ({ ...f, nameOnCard: e.target.value }))
          }
        />
        <input
          placeholder="1124 5555 5555 5555"
          inputMode="numeric"
          value={form.cardNumber}
          maxLength={23}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              cardNumber: formatCardNumber(e.target.value),
            }))
          }
        />
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <input
            placeholder="MM/YY"
            value={form.expiry}
            inputMode="numeric"
            maxLength={7}
            onChange={(e) =>
              setForm((f) => ({ ...f, expiry: formatExpiry(e.target.value) }))
            }
          />
          <input
            placeholder="CVV"
            inputMode="numeric"
            value={form.cvv}
            maxLength={4}
            onChange={(e) =>
              setForm((f) => ({ ...f, cvv: formatCVV(e.target.value) }))
            }
          />
        </div>
        <input
          placeholder="Amount (optional)"
          inputMode="numeric"
          value={form.amount}
          onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
        />
        <button type="submit">Submit Payment</button>
        <small>{status}</small>
      </form>
      <small style={{ display: "block", marginTop: "0.5rem" }}>
        Note: This demo stores card details in a local JSON file for testing
        only. Do not use real card numbers.
      </small>
    </section>
  );
}
