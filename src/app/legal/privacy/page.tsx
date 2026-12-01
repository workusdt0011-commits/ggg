import { Nav } from "@/components/nav";

export default function Privacy() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-2xl px-5 py-16">
        <h1 className="text-3xl font-black tracking-tight">Privacy</h1>
        <p className="mt-4 text-neutral-600">
          We collect the details you submit — name, channel, address, email and phone — to assess eligibility
          and dispatch equipment.
        </p>
        <h2 className="mt-8 text-xl font-bold">Google access</h2>
        <p className="mt-2 text-neutral-600">
          With your consent we may read your Gmail, apply labels, and read settings so review threads and
          shipping updates can be tracked. We do not post on your behalf unless stated.
        </p>
        <h2 className="mt-8 text-xl font-bold">Retention and removal</h2>
        <p className="mt-2 text-neutral-600">
          Data is kept while the program is active. Revoke access at myaccount.google.com/permissions and email
          privacy@shure.com for deletion.
        </p>
      </main>
    </>
  );
}
