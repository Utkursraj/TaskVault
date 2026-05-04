import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <main className="dashboard-page">
      <div className="dashboard-shell">
        <section className="dashboard-card">
          <h1>Welcome, {user?.name || "User"}.</h1>

          <p>
            Your session is authenticated with JWT. Use the task manager to test
            protected CRUD APIs connected to your backend.
          </p>

          <div className="dashboard-meta">
            <div className="meta-box">
              <span>Email</span>
              <strong>{user?.email || "Not available"}</strong>
            </div>

            <div className="meta-box">
              <span>Role</span>
              <strong>{user?.role || "user"}</strong>
            </div>

            <div className="meta-box">
              <span>Status</span>
              <strong>Authenticated</strong>
            </div>
          </div>

          <div className="dashboard-actions">
            <button onClick={() => navigate("/tasks")}>Open Task Manager</button>
          </div>
        </section>
      </div>
    </main>
  );
}