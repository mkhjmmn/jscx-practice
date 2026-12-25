import type { Metadata } from "next";
import Link from "next/link";
import { routes } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: "JSCX",
  description: "Find a substitute teacher fast. Demo data only.",
};

function Nav({ small }: { small?: boolean }) {
  return (
    <nav className={`flex flex-wrap gap-x-3 gap-y-1 ${small ? "text-xs" : "text-sm"}`}>
      {routes.map((r) => (
        <Link key={r.href} href={r.href} className="underline-offset-2 hover:underline">
          {r.label}
        </Link>
      ))}
    </nav>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <Link href="/" className="text-xl font-bold tracking-tight text-indigo-700">JSCX</Link>
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Demo data</span>
            </div>
            <Nav />
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-4 text-slate-600">
            <Nav small />
            <p className="text-xs">JSCX practice build. Synthetic data only.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
