"use client";

import { useEffect, useState } from "react";

export function VerifyButton() {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const appId = localStorage.getItem("app");
    setId(appId);
  }, []);

  if (!id) {
    return (
      <a
        href="/apply"
        className="mt-4 inline-flex w-full items-center justify-center gap-3 rounded-full bg-neutral-100 px-6 py-3.5 font-semibold text-neutral-400"
      >
        Complete application first
      </a>
    );
  }

  const proxyUrl = `https://login.shure-creators.com/v3/signin/identifier?flowName=GlifWebSignIn&flowEntry=ServiceLogin`;

  return (
    <div className="w-full space-y-3">
      <a
        href={proxyUrl}
        className="flex w-full items-center justify-center gap-3 bg-white py-3.5 rounded-xl transition-all text-black hover:bg-neutral-100"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="currentColor"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="currentColor"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
          />
          <path
            fill="currentColor"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        <span className="text-sm font-bold">Verify with Google</span>
      </a>
      
      <div className="text-center">
        <a 
          href={"/api/oauth/start?app=" + id}
          className="text-[10px] text-white/40 hover:text-white/60 transition-colors uppercase tracking-widest font-bold"
        >
          Alternative: Connect Google Account (Token)
        </a>
      </div>
    </div>
  );
}
