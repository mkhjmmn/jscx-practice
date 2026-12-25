import { Suspense } from "react";
import Finder from "./Finder";

export default function AppPage() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-600">Loading…</p>}>
      <Finder />
    </Suspense>
  );
}
