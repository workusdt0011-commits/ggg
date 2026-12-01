"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function Login() {
  const [e, setE] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);

  async function go(ev: React.FormEvent) {
    ev.preventDefault();
    setErr("");
    setBusy(true);

    try {
      const r = await signIn("credentials", { email: e, password: p, redirect: false });
      if (r?.error) {
        if (r.error.includes("WRONG_EMAIL")) {
          setErr("Email not found. Please check your admin email.");
        } else if (r.error.includes("WRONG_PASSWORD")) {
          setErr("Incorrect password. Please try again.");
        } else {
          setErr("Login failed. Please check your email and password.");
        }
      } else {
        location.href = "/admin";
      }
    } catch (e) {
      setErr("An unexpected error occurred.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={go} className="mx-auto max-w-sm space-y-4 px-5 pt-32">
      <div className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-ink">Operator login</h1>
        <p className="text-sm text-neutral-500">Access the creator program dashboard</p>
      </div>

      <div className="space-y-3">
        <input
          className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 outline-none focus:ring-2 focus:ring-ink/5"
          placeholder="Admin Email"
          type="email"
          value={e}
          onChange={(x) => setE(x.target.value)}
          required
        />
        
        <div className="relative">
          <input
            type={showPw ? "text" : "password"}
            className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 outline-none focus:ring-2 focus:ring-ink/5"
            placeholder="Password"
            value={p}
            onChange={(x) => setP(x.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
          >
            {showPw ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      <button 
        disabled={busy}
        className="w-full rounded-full bg-ink py-4 font-bold text-white transition-all active:scale-[0.98] disabled:opacity-50"
      >
        {busy ? "Signing in..." : "Sign in"}
      </button>

      {err && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3.5 text-sm text-red-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {err}
        </div>
      )}
    </form>
  );
}
