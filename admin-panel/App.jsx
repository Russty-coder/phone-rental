import React, { useState } from "react";
import { login, getPhones, addPhone } from "./api";

export default function App() {
  const [token, setToken] = useState("");
  const [phones, setPhones] = useState([]);
  const [form, setForm] = useState({ name: "", model: "" });

  if (!token) {
    return (
      <button
        onClick={async () => {
          const res = await login({
            username: "admin",
            password: "admin123",
          });
          setToken(res.data.token);
        }}
      >
        Admin Login
      </button>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>🖥 Admin Dashboard</h2>

      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Model"
        onChange={(e) => setForm({ ...form, model: e.target.value })}
      />

      <button
        onClick={async () => {
          await addPhone(form, token);
          const res = await getPhones(token);
          setPhones(res.data);
        }}
      >
        Add Phone
      </button>

      <h3>Inventory</h3>
      {phones.map((p) => (
        <div key={p.id}>
          {p.name} - {p.model} ({p.status})
        </div>
      ))}
    </div>
  );
}