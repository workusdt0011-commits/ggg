export function Stepper({ step }: { step: number }) {
  return (
    <div className="flex gap-2">
      {[1, 2, 3].map((n) => (
        <div key={n} className={"h-1 flex-1 rounded-full " + (n <= step ? "bg-volt" : "bg-neutral-200")} />
      ))}
    </div>
  );
}
