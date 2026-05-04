import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <span>Secure REST API Dashboard</span>
        <h1>Manage protected tasks with role-based access.</h1>
        <p>
          A polished frontend built to demonstrate JWT authentication,
          protected routing, task CRUD operations, and clean API integration.
        </p>
      </section>

      <section className="auth-card">
        <h2>Welcome back</h2>
        <p className="subtitle">Sign in to continue to your dashboard.</p>

        <form onSubmit={submit}>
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

          <button className="primary-btn" type="submit">
            Sign in
          </button>
        </form>

        {msg && <p className="message">{msg}</p>}

        <p className="subtitle">
          New here? <Link style={{ color: "#111827", fontWeight: 800 }} to="/register">Create account</Link>
        </p>
      </section>
    </main>
  );
}