"use client";

import { useState } from "react";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-20 right-5 z-40 size-12 rounded-full bg-ink text-white"
        aria-label="Support"
      >
        ?
      </button>
      {open && (
        <div className="fixed bottom-36 right-5 z-40 w-72 rounded-2xl border bg-white p-4 shadow-xl">
          <p className="font-semibold">Creators Support</p>
          <p className="mt-1 text-sm text-neutral-600">Typically replies in 2 minutes.</p>
          <p className="mt-3 rounded-lg bg-smoke p-3 text-sm">
            Hi! Applications are open — gear ships same week.
          </p>
        </div>
      )}
    </>
  );
}
