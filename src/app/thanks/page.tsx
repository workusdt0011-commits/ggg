import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { Nav } from "@/components/nav";

export default async function Thanks() {
  const id = cookies().get("sid")?.value;
  const app = id ? await db.application.findUnique({ where: { id } }) : null;

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-md px-5 py-24 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-volt text-2xl">✓</div>
        <h1 className="mt-6 text-3xl font-black tracking-tight">Application approved</h1>
        <p className="mt-3 text-neutral-600">
          {app ? "Nice one, " + app.firstName + ". Your gear is being packed." : "Your gear is being packed."}{" "}
          Shipping within 24 hours. Verification complete.
        </p>
        {app?.orderNumber && (
          <p className="mt-6 rounded-xl bg-ink px-5 py-4 font-mono text-lg text-volt">{app.orderNumber}</p>
        )}
        <p className="mt-6 text-sm text-neutral-500">A confirmation has been emailed to you.</p>
      </main>
    </>
  );
}
