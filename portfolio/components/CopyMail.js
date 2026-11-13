"use client";
import { useState } from "react";
export default function CopyMail({ email }) {
  const [done, setDone] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(email); setDone(true); setTimeout(() => setDone(false), 1800); } catch { location.href = `mailto:${email}`; } };
  return (
    <div className="mailwrap">
      <button className="big-mail" onClick={copy}>{email}</button>
      <div className="mail-hint">{done ? "Copied to clipboard ✓" : <>Click to copy, or <a href={`mailto:${email}`}>open your mail app</a></>}</div>
    </div>
  );
}
