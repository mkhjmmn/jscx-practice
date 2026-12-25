import Link from "next/link";

const features = [
  {
    id: "F1",
    name: "Ranked substitutes",
    href: "/app",
    action: "Choose the Maths absence and click Find substitutes.",
    expected: "Six people appear in order, each with a score out of 100 and a one-line reason. Ada Quillfeather is first with 98.",
  },
  {
    id: "F2",
    name: "Blocked people explained",
    href: "/app",
    action: "After clicking Find substitutes, scroll to the Blocked section.",
    expected: "Cleo Marshwick and Gia Pemberlock are listed with their permit expiry date and the label Rule R1.",
  },
];

export default function Features() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Features</h1>
      {features.map((f) => (
        <article key={f.id} className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <h2 className="text-lg font-semibold">{f.id} {f.name}</h2>
          <p className="mt-2"><span className="font-semibold">Action:</span> {f.action}</p>
          <p className="mt-1"><span className="font-semibold">Expected result:</span> {f.expected}</p>
          <Link href={f.href} className="mt-3 inline-block font-semibold text-indigo-700 underline">Try {f.id} in the app</Link>
        </article>
      ))}
    </div>
  );
}
