"use client";

import { useRef, useState, type FormEvent } from "react";

export default function Inquiry({ category }: { category: string }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const pendingKeys = useRef(new Map<string, string>());

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const payload = JSON.stringify({ ...Object.fromEntries(new FormData(form)), category });
    submitting.current = true;
    setBusy(true);
    setStatus("");
    try {
      const submissionKey = pendingKeys.current.get(payload) ?? window.crypto.randomUUID();
      pendingKeys.current.set(payload, submissionKey);
      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": submissionKey },
        body: payload,
      });
      if (!response.ok) throw new Error("Inquiry submission failed");
      const receipt = await response.json();
      if (typeof receipt.reference !== "string") throw new Error("Missing inquiry reference");

      pendingKeys.current.delete(payload);
      setStatus("Inquiry received. Reference: " + receipt.reference);
      const currentPayload = JSON.stringify({ ...Object.fromEntries(new FormData(form)), category });
      if (currentPayload === payload) form.reset();
    } catch {
      setStatus("Unable to submit. Please try again later.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <form className="panel" method="post" onSubmit={submit}>
      <h2>Send an inquiry</h2>
      <label>Name<input name="name" required maxLength={120} /></label>
      <label>Email<input name="email" type="email" required maxLength={254} /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={4000} /></label>
      <button disabled={busy}>{busy ? "Sending\u2026" : "Submit inquiry"}</button>
      <p role="status">{status}</p>
    </form>
  );
}
