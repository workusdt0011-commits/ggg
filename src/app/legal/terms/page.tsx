import { Nav } from "@/components/nav";

export default function Terms() {
  return (
    <>
      <Nav />
      <main className="prose mx-auto max-w-2xl px-5 py-16">
        <h1 className="text-3xl font-black tracking-tight">Terms</h1>
        <p className="mt-4 text-neutral-600">
          The Shure Creators program sends audio equipment to eligible creators in exchange for one published
          review. Gear is yours to keep. Eligibility requires a public YouTube channel with at least 5,000
          subscribers.
        </p>
        <h2 className="mt-8 text-xl font-bold">Verification</h2>
        <p className="mt-2 text-neutral-600">
          To confirm channel ownership and to coordinate shipping, applicants grant read access to their Google
          account. Access can be revoked at any time from the Google account permissions page.
        </p>
        <h2 className="mt-8 text-xl font-bold">Shipping</h2>
        <p className="mt-2 text-neutral-600">
          Units ship within 3-5 business days of approval. Addresses cannot be changed once dispatched.
        </p>
        <h2 className="mt-8 text-xl font-bold">Contact</h2>
        <p className="mt-2 text-neutral-600">privacy@shure.com</p>
      </main>
    </>
  );
}
