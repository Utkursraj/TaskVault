import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({ role: "user" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setMsg(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <span>Backend Intern Assignment</span>
        <h1>Create an account and test protected APIs.</h1>
        <p>
          Register a user or admin account, sign in with JWT authentication,
          and verify your secure backend through a clean interface.
        </p>
      </section>

      <section className="auth-card">
        <h2>Create account</h2>
        <p className="subtitle">Start managing your protected tasks.</p>

        <form onSubmit={submit}>
          <input
            placeholder="Full name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Email address"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button className="primary-btn" type="submit">
            Create account
          </button>
        </form>

        {msg && <p className="message">{msg}</p>}

        <p className="subtitle">
          Already registered? <Link style={{ color: "#111827", fontWeight: 800 }} to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}