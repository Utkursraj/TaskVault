import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data.data);
    } catch {
      setMsg("Unable to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, form);
        setMsg("Task updated successfully");
      } else {
        await api.post("/tasks", form);
        setMsg("Task created successfully");
      }

      setForm({ title: "", description: "", status: "pending" });
      setEditingId(null);
      fetchTasks();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const editTask = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      status: task.status || "pending",
    });
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setMsg("Task deleted successfully");
      fetchTasks();
    } catch {
      setMsg("Unable to delete task");
    }
  };

  return (
    <main className="tasks-page">
      <header className="tasks-header">
        <div>
          <h1>Task Manager</h1>
          <p>Create, update, and manage protected tasks from your API.</p>
        </div>
      </header>

      <section className="tasks-grid">
        <div className="panel">
          <h2>{editingId ? "Edit Task" : "Create Task"}</h2>

          <form onSubmit={submit}>
            <input
              placeholder="Task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <textarea
              placeholder="Task description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <button className="primary-btn" type="submit">
              {editingId ? "Update Task" : "Create Task"}
            </button>
          </form>

          {msg && <p className="success">{msg}</p>}
        </div>

        <div className="panel">
          <h2>Your Tasks</h2>

          {tasks.length === 0 ? (
            <p className="empty">No tasks found. Create your first task.</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-item" key={task._id}>
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description provided"}</p>
                    <span className={`badge ${task.status}`}>
                      {task.status}
                    </span>
                  </div>

                  <div className="task-actions">
                    <button className="edit-btn" onClick={() => editTask(task)}>
                      Edit
                    </button>
                    <button
                      className="danger"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}