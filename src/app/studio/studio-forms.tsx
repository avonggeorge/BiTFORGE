"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import styles from "./studio.module.css";

export function LoginForm() {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("");
    const data = new FormData(event.currentTarget);
    try {
      const result = await fetch("/api/auth/sign-in/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), password: data.get("password"), rememberMe: false }),
      });
      if (result.ok) { router.replace("/studio"); router.refresh(); return; }
      setStatus(result.status === 429 ? "Too many attempts. Try again in a minute." :
        result.status === 503 ? "Sign-in is temporarily unavailable." : "Unable to sign in with those details.");
    } catch {
      setStatus("Sign-in is temporarily unavailable.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" className={styles.stack} onSubmit={signIn}>
      <label>Email<input name="email" type="email" autoComplete="username" maxLength={254} required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" maxLength={128} required /></label>
      <button disabled={busy}>{busy ? "Signing in" : "Sign in"}</button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}

export function StudioForm({
  endpoint, label, initial, children, signOut = false,
}: {
  endpoint: string; label: string; initial?: Record<string, string | boolean>; children?: ReactNode; signOut?: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("");
    const entries = Object.fromEntries(new FormData(event.currentTarget));
    const payload: Record<string, unknown> = { ...initial, ...entries };
    if (payload.assignedToId === "") payload.assignedToId = null;
    try {
      const response = await fetch(endpoint, {
        method: signOut ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        setStatus("The change could not be saved. Refresh the page and try again.");
        return;
      }
      if (signOut) router.replace("/studio/login");
      else setStatus("Saved.");
      router.refresh();
    } catch {
      setStatus("The request could not be completed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" className={styles.stack} onSubmit={submit}>
      {children}
      <button disabled={busy}>{busy ? "Working" : label}</button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}
