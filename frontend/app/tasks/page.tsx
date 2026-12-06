"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import styles from "@/components/ui.module.css";

type Task = { _id: string; title: string; done: boolean };

export default function TasksPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("token")) { router.push("/login"); return; }
    api("/tasks").then(setTasks).catch(() => { localStorage.removeItem("token"); router.push("/login"); });
  }, [router]);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    try {
      const t = await api("/tasks", { method: "POST", body: JSON.stringify({ title }) });
      setTasks([t, ...tasks]); setTitle("");
    } catch (err) { setError((err as Error).message); }
  }
  async function toggle(t: Task) {
    const u = await api(`/tasks/${t._id}`, { method: "PUT", body: JSON.stringify({ done: !t.done }) });
    setTasks(tasks.map((x) => (x._id === t._id ? u : x)));
  }
  async function remove(id: string) {
    await api(`/tasks/${id}`, { method: "DELETE" });
    setTasks(tasks.filter((x) => x._id !== id));
  }
  function logout() { localStorage.removeItem("token"); router.push("/login"); }

  return (
    <div className={styles.card}>
      <div className={styles.row}><h1>My Tasks</h1><button onClick={logout}>Logout</button></div>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={add} className={styles.row}>
        <input placeholder="New task" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <button type="submit">Add</button>
      </form>
      <ul className={styles.list}>
        {tasks.map((t) => (
          <li key={t._id}>
            <label className={t.done ? styles.done : ""}>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t)} /> {t.title}
            </label>
            <button onClick={() => remove(t._id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}