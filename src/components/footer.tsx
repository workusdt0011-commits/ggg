import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t py-12 text-sm text-neutral-500">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:justify-between">
        <div>
          <p className="font-black tracking-tighter text-black">SHURE CREATORS</p>
          <p className="mt-2 max-w-xs">Premium audio for people who actually use it.</p>
        </div>
        <div className="flex gap-12">
          <ul className="space-y-2">
            <li>
              <Link href="/legal/terms">Terms</Link>
            </li>
            <li>
              <Link href="/legal/privacy">Privacy</Link>
            </li>
            <li>
              <a href="mailto:privacy@shure.com">privacy@shure.com</a>
            </li>
          </ul>
          <ul className="space-y-2">
            <li>
              <a href="https://www.youtube.com/user/shureinc">YouTube</a>
            </li>
            <li>
              <a href="https://www.instagram.com/shure">Instagram</a>
            </li>
            <li>
              <a href="https://twitter.com/shure">X</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
