import { useEffect, useState } from "react";

const BASE = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "").replace(/\/api$/, "");
const API = BASE + "/api/tasks";
const EMPTY = { title: "", description: "", priority: "Medium", dueDate: "", status: "Pending" };

async function call(url, method = "GET", body) {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

function Header({ pending }) {
  return <header><h1>Student Task Tracker</h1><p>Pending tasks: <b>{pending}</b></p></header>;
}

function TaskForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState("");
  useEffect(() => { setForm(editing || EMPTY); setMsg(""); }, [editing]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.dueDate) return setMsg("Title, description and due date are required.");
    setMsg("");
    if (await onSave(form)) setForm(EMPTY);
  }

  return (
    <form onSubmit={submit}>
      <input name="title" placeholder="Title" value={form.title} onChange={change} />
      <input name="description" placeholder="Description" value={form.description} onChange={change} />
      <select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select>
      <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
      <button>{editing ? "Update" : "Add"}</button>
      {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      {msg && <p className="error">{msg}</p>}
    </form>
  );
}

function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (!tasks.length) return <p>No tasks found.</p>;
  return tasks.map((t) => (
    <div className="card" key={t.id}>
      <h3>{t.title} ({t.priority})</h3>
      <p>{t.description}</p>
      <p>Due: {t.dueDate} | Status: <b>{t.status}</b></p>
      <button onClick={() => onToggle(t)}>{t.status === "Done" ? "Mark Pending" : "Mark Done"}</button>
      <button onClick={() => onEdit(t)}>Edit</button>
      <button onClick={() => onDelete(t)}>Delete</button>
    </div>
  ));
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    try { setTasks(await call(API)); setError(""); }
    catch { setError("Could not load tasks. Please try again."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function run(action) {
    try { await action(); await load(); return true; }
    catch (e) { setError("Request failed: " + e.message); return false; }
  }
  const save = (form) => run(async () => {
    await call(editing ? `${API}/${editing.id}` : API, editing ? "PATCH" : "POST", form);
    setEditing(null);
  });
  const toggle = (t) => run(() => call(`${API}/${t.id}`, "PATCH", { status: t.status === "Done" ? "Pending" : "Done" }));
  const remove = (t) => window.confirm(`Delete "${t.title}"?`) && run(() => call(`${API}/${t.id}`, "DELETE"));

  return (
    <main>
      <style>{`main{max-width:700px;margin:auto;padding:16px;font-family:sans-serif}form{display:flex;flex-wrap:wrap;gap:8px}input,select,button{padding:8px;margin-right:4px}.card{border:1px solid #888;border-radius:8px;padding:12px;margin:10px 0}.error{color:red}`}</style>
      <Header pending={tasks.filter((t) => t.status === "Pending").length} />
      <TaskForm editing={editing} onSave={save} onCancel={() => setEditing(null)} />
      <p>Filter: <select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option><option>Pending</option><option>Done</option></select></p>
      {error && <p className="error">{error}</p>}
      {loading ? <p>Loading...</p> : <TaskList tasks={tasks.filter((t) => filter === "All" || t.status === filter)} onToggle={toggle} onEdit={setEditing} onDelete={remove} />}
    </main>
  );
}