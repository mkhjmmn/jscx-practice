import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col gap-5 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Find a substitute teacher in one click.</h1>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/app" className="rounded-lg bg-indigo-700 px-5 py-3 text-center font-semibold text-white">Open the app</Link>
        <Link href="/features" className="rounded-lg border border-indigo-700 px-5 py-3 text-center font-semibold text-indigo-700">See features</Link>
      </div>
    </section>
  );
}
