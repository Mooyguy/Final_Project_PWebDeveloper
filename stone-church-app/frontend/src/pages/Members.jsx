import { useEffect, useState } from "react";
import axios from "axios";
import Slider from "../components/Slider";

const API = "http://localhost:3001";

export default function Members() {
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState("");

  const load = async () => {
    setStatus("Loading...");
    try {
      const { data } = await axios.get(`${API}/members`);
      setMembers(data);
      setStatus("");
    } catch (e) {
      console.error(e);
      setStatus("Failed to load members");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (id, patch) => {
    setStatus("Saving...");
    try {
      const { data } = await axios.put(`${API}/members/${id}`, patch);
      setMembers((ms) => ms.map((m) => (m.id === id ? data.member : m)));
      setStatus("Saved");
    } catch (e) {
      console.error(e);
      setStatus("Failed to save");
    }
  };

  return (
    <section>
      <Slider
        slides={[
          {
            id: "all1",
            title: "Members",
            subtitle: "Administrative view",
            bg: "#1E3A8A",
          },
        ]}
      />
      <h2>Members</h2>
      <small>{status}</small>
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "0.5rem",
          }}
        >
          <thead>
            <tr>
              <th style={th}>ID</th>
              <th style={th}>Name</th>
              <th style={th}>Email</th>
              <th style={th}>Phone</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <Row key={m.id} member={m} onSave={save} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Row({ member, onSave }) {
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({
    name: member.name || "",
    email: member.email || "",
    phone: member.phone || "",
  });

  const submit = (e) => {
    e.preventDefault();
    onSave(member.id, form);
    setEdit(false);
  };

  return (
    <tr>
      <td style={td}>
        <code>{String(member.id)}</code>
      </td>
      <td style={td}>
        {edit ? (
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        ) : (
          member.name
        )}
      </td>
      <td style={td}>
        {edit ? (
          <input
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        ) : (
          member.email
        )}
      </td>
      <td style={td}>
        {edit ? (
          <input
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
        ) : (
          member.phone
        )}
      </td>
      <td style={td}>
        {edit ? (
          <>
            <button onClick={submit}>Save</button>
            <button
              onClick={() => {
                setEdit(false);
                setForm({
                  name: member.name || "",
                  email: member.email || "",
                  phone: member.phone || "",
                });
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button onClick={() => setEdit(true)}>Edit</button>
        )}
      </td>
    </tr>
  );
}

const th = {
  textAlign: "left",
  borderBottom: "1px solid #ddd",
  padding: "8px",
};
const td = { borderBottom: "1px solid #eee", padding: "8px" };
