import { ApplyForm } from "./apply-form";
import { Nav } from "@/components/nav";

export default function Apply() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-lg px-5 py-14">
        <ApplyForm />
      </main>
    </>
  );
}
