"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { absences, rank } from "@/lib/data";

export default function Finder() {
  const param = useSearchParams().get("role");
  const role = param === "admin" ? "Admin (demo)" : param === "user" ? "Secretary (demo)" : "Guest";
  const [selected, setSelected] = useState(absences[0].id);
  const [shown, setShown] = useState<string | null>(null);
  const result = shown ? rank(shown) : null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Find substitutes</h1>
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">Role: {role}</span>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-semibold">1. Choose an absence</legend>
        {absences.map((a) => (
          <label key={a.id} className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3 ${selected === a.id ? "border-indigo-600 ring-1 ring-indigo-600" : "border-slate-200"}`}>
            <input type="radio" name="absence" className="mt-1" checked={selected === a.id} onChange={() => { setSelected(a.id); setShown(null); }} />
            <span className="text-sm">
              <span className="font-semibold">{a.subject}</span>, {a.day} {a.date}
              <span className="block text-slate-600">Absent: {a.teacher}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <button onClick={() => setShown(selected)} className="rounded-lg bg-indigo-700 px-5 py-3 font-semibold text-white">
        Find substitutes
      </button>

      {result && (
        <div className="flex flex-col gap-5">
          <section>
            <h2 className="mb-2 text-lg font-semibold">Ranked substitutes</h2>
            <ol className="flex flex-col gap-2">
              {result.ranked.map((r, i) => (
                <li key={r.sub.id} className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3">
                  <div className="min-w-0 text-sm">
                    <p className="font-semibold">{i + 1}. {r.sub.name}</p>
                    <p className="text-slate-600">{r.reason}</p>
                  </div>
                  <p className="shrink-0 text-right text-lg font-bold text-indigo-700">{r.score}<span className="text-xs font-normal text-slate-500">/100</span></p>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-semibold">Blocked</h2>
            <ul className="flex flex-col gap-2">
              {result.blocked.map((b) => (
                <li key={b.sub.id} className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3">
                  <div className="min-w-0 text-sm">
                    <p className="font-semibold">{b.sub.name}</p>
                    <p className="text-slate-700">{b.reason}</p>
                  </div>
                  <span className="shrink-0 rounded bg-red-700 px-2 py-0.5 text-xs font-bold text-white">Rule {b.rule}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
