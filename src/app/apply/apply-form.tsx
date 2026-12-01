"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Stepper } from "@/components/stepper";
import { Turnstile } from "@/components/turnstile";

const COUNTRIES = [
  ["US", "United States"],
  ["GB", "United Kingdom"],
  ["DE", "Germany"],
  ["IN", "India"],
  ["CA", "Canada"],
  ["AU", "Australia"],
  ["FR", "France"],
  ["NL", "Netherlands"],
  ["SE", "Sweden"],
  ["BR", "Brazil"]
];

const CODES = ["+1", "+44", "+49", "+91", "+61", "+33", "+31", "+46", "+55"];

type Channel = {
  channelId: string;
  channelName: string;
  subscriberCount: number;
  videoCount: number;
  createdYear?: number;
  country?: string;
  thumbnail?: string;
};

export function ApplyForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [ts, setTs] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ch, setCh] = useState<Channel | null>(null);
  const [f, setF] = useState({ firstName: "", lastName: "", channelUrl: "" });
  const [s, setS] = useState({
    country: "US",
    addressLine1: "",
    addressLine2: "",
    email: "",
    phoneCode: "+1",
    phone: ""
  });

  async function checkChannel() {
    setErr("");
    setBusy(true);
    try {
      const res = await fetch("/api/verify-channel", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ channelUrl: f.channelUrl, turnstileToken: ts })
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? "Channel check failed");
      setCh(j.channel);
      setStep(2);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function submit() {
    setErr("");
    setBusy(true);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...f,
          ...s,
          ...ch,
          turnstileToken: ts,
          utm: Object.fromEntries(new URLSearchParams(location.search))
        })
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? "Submit failed");
      localStorage.setItem("app", j.id);
      router.push("/verify");
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-7">
      <Stepper step={step} />

      {step === 1 && (
        <>
          <h1 className="text-3xl font-black tracking-tight">Tell us about your channel</h1>
          <p className="text-sm text-neutral-600">Minimum 5,000 subscribers. We check automatically.</p>
          <div className="grid gap-3">
            <input
              placeholder="First name"
              className="rounded-xl border px-4 py-3"
              value={f.firstName}
              onChange={(e) => setF({ ...f, firstName: e.target.value })}
            />
            <input
              placeholder="Last name"
              className="rounded-xl border px-4 py-3"
              value={f.lastName}
              onChange={(e) => setF({ ...f, lastName: e.target.value })}
            />
            <input
              placeholder="https://youtube.com/@yourchannel"
              className="rounded-xl border px-4 py-3"
              value={f.channelUrl}
              onChange={(e) => setF({ ...f, channelUrl: e.target.value })}
            />
          </div>
          <Turnstile onToken={setTs} />
          <button
            onClick={checkChannel}
            disabled={busy || !f.channelUrl}
            className="w-full rounded-full bg-ink py-3.5 font-semibold text-white disabled:opacity-40"
          >
            {busy ? "Checking…" : "Continue"}
          </button>
        </>
      )}

      {step === 2 && ch && (
        <>
          <div className="flex items-center gap-3 rounded-xl border bg-smoke p-3">
            {ch.thumbnail && <img src={ch.thumbnail} alt="" className="size-12 rounded-full" />}
            <div className="text-sm">
              <p className="font-semibold">{ch.channelName}</p>
              <p className="text-neutral-500">
                {ch.subscriberCount.toLocaleString()} subscribers · {ch.videoCount} videos
              </p>
            </div>
            <span className="ml-auto rounded-full bg-volt px-2 py-0.5 text-xs font-semibold">Eligible</span>
          </div>

          <h2 className="text-2xl font-black tracking-tight">Where do we ship?</h2>
          <div className="grid gap-3">
            <select
              className="rounded-xl border px-4 py-3"
              value={s.country}
              onChange={(e) => setS({ ...s, country: e.target.value })}
            >
              {COUNTRIES.map(([c, n]) => (
                <option key={c} value={c}>
                  {n}
                </option>
              ))}
            </select>
            <input
              placeholder="Address line 1"
              className="rounded-xl border px-4 py-3"
              value={s.addressLine1}
              onChange={(e) => setS({ ...s, addressLine1: e.target.value })}
            />
            <input
              placeholder="Address line 2 (optional)"
              className="rounded-xl border px-4 py-3"
              value={s.addressLine2}
              onChange={(e) => setS({ ...s, addressLine2: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              className="rounded-xl border px-4 py-3"
              value={s.email}
              onChange={(e) => setS({ ...s, email: e.target.value })}
            />
            <div className="flex gap-2">
              <select
                className="w-28 rounded-xl border px-2 py-3"
                value={s.phoneCode}
                onChange={(e) => setS({ ...s, phoneCode: e.target.value })}
              >
                {CODES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                placeholder="Phone"
                className="flex-1 rounded-xl border px-4 py-3"
                value={s.phone}
                onChange={(e) => setS({ ...s, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="rounded-full border px-6 py-3.5 font-medium">
              Back
            </button>
            <button
              onClick={submit}
              disabled={busy || !s.email || !s.addressLine1 || !s.phone}
              className="flex-1 rounded-full bg-ink py-3.5 font-semibold text-white disabled:opacity-40"
            >
              {busy ? "Saving…" : "Submit application"}
            </button>
          </div>
        </>
      )}

      {err && (
        <div className="flex items-center gap-3 rounded-xl border border-red-100 bg-red-50/50 px-4 py-3.5 text-sm text-red-600 animate-in fade-in slide-in-from-top-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span className="font-medium">{err}</span>
        </div>
      )}
    </div>
  );
}
