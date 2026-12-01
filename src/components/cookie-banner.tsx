"use client";

import { useEffect, useState } from "react";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("ck")) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex flex-wrap items-center justify-center gap-3 border-t bg-white p-3 text-sm">
      <span>We use cookies to improve your experience.</span>
      <button
        onClick={() => {
          localStorage.setItem("ck", "1");
          setShow(false);
        }}
        className="rounded-full bg-ink px-4 py-1.5 text-white"
      >
        Accept
      </button>
    </div>
  );
}
