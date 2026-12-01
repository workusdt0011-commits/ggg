"use client";

import { useEffect, useState } from "react";

const FIELDS = ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "MAIL_FROM", "TURNSTILE_SITE_KEY"];

export default function Settings() {
  const [v, setV] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then(setV);
  }, []);

  return (
    <div className="mx-auto max-w-xl p-6">
      <h1 className="text-xl font-black">Settings</h1>
      <p className="mt-1 text-sm text-neutral-500">DB values override env vars at runtime.</p>
      <div className="mt-4 space-y-3">
        {FIELDS.map((f) => (
          <label key={f} className="block text-sm">
            <span className="text-neutral-500">{f}</span>
            <input
              value={v[f] ?? ""}
              onChange={(e) => setV({ ...v, [f]: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>
        ))}
      </div>
      <button
        onClick={async () => {
          await fetch("/api/admin/settings", { method: "POST", body: JSON.stringify(v) });
          setSaved(true);
        }}
        className="mt-5 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
      >
        Save
      </button>
      {saved && <p className="mt-2 text-sm text-emerald-600">Saved</p>}
    </div>
  );
}
