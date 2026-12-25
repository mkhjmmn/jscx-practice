export const routes: { href: string; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/app", label: "App" },
  { href: "/features", label: "Features" },
  { href: "/demo-user", label: "Demo user" },
  { href: "/demo-admin", label: "Demo admin" },
  { href: "/admin", label: "Admin" },
  { href: "/data", label: "Data" },
  { href: "/security", label: "Security" },
  { href: "/architecture", label: "Architecture" },
  { href: "/presentation", label: "Presentation" },
  { href: "/pitchdeck", label: "Pitch deck" },
  { href: "/audit", label: "Audit" },
];

export const pages: Record<string, { title: string; body: string }> = {
  admin: {
    title: "Admin",
    body: "There is no real admin area in this practice build. The demo admin link opens the same app with the role label set to Admin; it does not unlock extra screens, and nothing can be edited or saved.",
  },
  data: {
    title: "Data",
    body: "All data is synthetic. Eight made-up substitutes and three sample absences live in one file, src/lib/data.ts. There is no database, nothing you click is stored, and no real school or person is represented.",
  },
  security: {
    title: "Security",
    body: "JSCX has no login, no API keys, no cookies of its own and no personal data. Ranking runs in your browser on the bundled demo data. Rule R1 blocks anyone whose permit expired before the absence date.",
  },
  architecture: {
    title: "Architecture",
    body: "A Next.js App Router project in TypeScript with Tailwind CSS, hosted on Vercel. One shared layout holds the header and footer, one data file holds the substitutes and the scoring function, and one content file holds this text.",
  },
  presentation: {
    title: "Presentation",
    body: "To present JSCX: open the app, pick one of the three sample absences, press Find substitutes, read out the top score and its reason, then scroll to Blocked to show the two expired permits and rule R1. It takes under a minute.",
  },
  pitchdeck: {
    title: "Pitch deck",
    body: "Problem: a school secretary loses the morning phoning around for cover. Idea: a ranked list with a score out of 100 and a plain reason for each person, with ineligible people blocked and explained. Status: a practice demo on made-up data, built in one short session.",
  },
  audit: {
    title: "Audit",
    body: "Every result shows its score and the reason behind it, and every blocked person shows the rule ID R1 and the expiry date that triggered it. This build keeps no audit log, because nothing is stored.",
  },
};
