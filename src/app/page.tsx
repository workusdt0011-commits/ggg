
import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat-widget";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleBadge } from "@/components/google-badge";

const GEAR = [
  { sku: "MV7", name: "MV7+ Podcast Microphone", price: "249" },
  { sku: "SM7B", name: "SM7B Vocal Microphone", price: "399" },
  { sku: "AONIC50", name: "AONIC 50 Wireless Headphones", price: "299" }
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-20">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <span className="size-1.5 rounded-full bg-volt" /> 412 units shipped this month
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-tighter sm:text-7xl">
            Get premium audio gear.
            <br />
            Keep it. Just review it.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-600">
            We send gear to working creators. You post one honest review. No fees, no returns, no catch.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/apply"
              className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-neutral-800"
            >
              Apply for the Creators Program
            </Link>
            <span className="text-sm text-neutral-500">5,000+ subscribers required</span>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {GEAR.map((g) => (
              <div key={g.sku} className="rounded-2xl border bg-smoke p-5">
                <Image
                  src={"https://products.shureweb.eu/products/" + g.sku + "/1.png"}
                  alt={g.name}
                  width={400}
                  height={400}
                  className="mx-auto aspect-square object-contain"
                />
                <p className="mt-4 font-semibold">{g.name}</p>
                <p className="text-sm text-neutral-500">${g.price} · yours to keep</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y bg-smoke py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-3">
            {[
              ["1", "Apply", "Tell us about your channel."],
              ["2", "Verify", "Confirm it is really yours."],
              ["3", "Ship", "Gear arrives in 3-5 days."]
            ].map(([n, t, d]) => (
              <div key={n}>
                <p className="font-mono text-xs text-neutral-400">0{n}</p>
                <p className="mt-2 text-lg font-semibold">{t}</p>
                <p className="text-neutral-600">{d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
      <CookieBanner />
      <GoogleBadge />
    </>
  );
}
