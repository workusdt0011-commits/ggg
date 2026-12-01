import Link from "next/link";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-xl font-black tracking-tighter">
          SHURE
          <span className="ml-2 text-xs font-semibold tracking-widest text-neutral-400">CREATORS</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/apply" className="hidden sm:inline">
            Apply
          </Link>
          <Link href="/legal/terms" className="hidden sm:inline">
            Terms
          </Link>
          <Link href="/apply" className="rounded-full bg-ink px-4 py-2 font-medium text-white">
            Get gear
          </Link>
        </nav>
      </div>
    </header>
  );
}
