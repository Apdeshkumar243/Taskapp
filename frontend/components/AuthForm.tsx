"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import styles from "./ui.module.css";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const body = JSON.stringify({ email, password });
      if (mode === "register") {
        await api("/auth/register", { method: "POST", body });
        router.push("/login");
      } else {
        const { token } = await api("/auth/login", { method: "POST", body });
        localStorage.setItem("token", token);
        router.push("/tasks");
      }
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={submit} className={styles.card}>
      <h1>{mode === "login" ? "Login" : "Register"}</h1>
      {error && <p className={styles.error}>{error}</p>}
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
      <button type="submit">{mode === "login" ? "Login" : "Create account"}</button>
      <p>
        {mode === "login" ? <Link href="/register">New here? Register</Link> : <Link href="/login">Have an account? Login</Link>}
      </p>
    </form>
  );
}