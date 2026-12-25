import Link from "next/link";

export default function Demo() {
  return (
    <section className="flex flex-col gap-4 py-6">
      <h1 className="text-2xl font-bold">Demo user</h1>
      <p className="text-sm text-slate-700">One click opens the app as the demo secretary. No login, no password.</p>
      <Link href="/app?role=user" className="rounded-lg bg-indigo-700 px-5 py-3 text-center font-semibold text-white sm:self-start">Enter the app as secretary</Link>
    </section>
  );
}
