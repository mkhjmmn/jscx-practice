// Demo data only. Every person here is made up.
export type Substitute = {
  id: string;
  name: string;
  subjects: string[];
  days: string[];
  km: number;
  rating: number; // out of 5
  permitExpires: string; // YYYY-MM-DD
};

export type Absence = {
  id: string;
  teacher: string;
  subject: string;
  date: string; // YYYY-MM-DD
  day: string;
};

export const substitutes: Substitute[] = [
  { id: "S1", name: "Ada Quillfeather", subjects: ["Maths", "Science"], days: ["Mon", "Tue", "Wed"], km: 3, rating: 4.8, permitExpires: "2027-08-31" },
  { id: "S2", name: "Ben Tarrowby", subjects: ["English", "History"], days: ["Tue", "Thu", "Fri"], km: 7, rating: 4.5, permitExpires: "2027-06-30" },
  { id: "S3", name: "Cleo Marshwick", subjects: ["Maths"], days: ["Mon", "Tue", "Thu", "Fri"], km: 12, rating: 4.9, permitExpires: "2026-11-30" },
  { id: "S4", name: "Dev Okorolund", subjects: ["Science", "Maths"], days: ["Wed", "Thu", "Fri"], km: 5, rating: 4.2, permitExpires: "2028-01-15" },
  { id: "S5", name: "Esme Hollowby", subjects: ["English"], days: ["Mon", "Wed", "Thu"], km: 2, rating: 4.6, permitExpires: "2027-03-31" },
  { id: "S6", name: "Finn Abelstroud", subjects: ["History", "English"], days: ["Tue", "Wed", "Thu"], km: 18, rating: 3.9, permitExpires: "2027-12-31" },
  { id: "S7", name: "Gia Pemberlock", subjects: ["Science"], days: ["Mon", "Tue", "Wed", "Thu", "Fri"], km: 9, rating: 4.4, permitExpires: "2026-09-30" },
  { id: "S8", name: "Hal Wintergreen", subjects: ["Maths", "English", "Science"], days: ["Tue", "Fri"], km: 22, rating: 4.0, permitExpires: "2027-10-31" },
];

export const absences: Absence[] = [
  { id: "A1", teacher: "Ms Rowan (made up)", subject: "Maths", date: "2027-01-12", day: "Tue" },
  { id: "A2", teacher: "Mr Pike (made up)", subject: "English", date: "2027-01-14", day: "Thu" },
  { id: "A3", teacher: "Dr Sable (made up)", subject: "Science", date: "2027-01-13", day: "Wed" },
];

export type Ranked = { sub: Substitute; score: number; reason: string };
export type Blocked = { sub: Substitute; rule: "R1"; reason: string };

// Score out of 100: subject 50, free that day 25, distance up to 15, rating up to 10.
// Rule R1: a substitute whose permit expires before the absence date is blocked.
export function rank(absenceId: string): { ranked: Ranked[]; blocked: Blocked[] } {
  const a = absences.find((x) => x.id === absenceId) ?? absences[0];
  const ranked: Ranked[] = [];
  const blocked: Blocked[] = [];
  for (const sub of substitutes) {
    if (sub.permitExpires < a.date) {
      blocked.push({ sub, rule: "R1", reason: `Permit expired on ${sub.permitExpires}, before the absence on ${a.date}.` });
      continue;
    }
    const teaches = sub.subjects.includes(a.subject);
    const free = sub.days.includes(a.day);
    const distance = Math.max(0, 15 - Math.round(sub.km / 2));
    const rating = Math.round(sub.rating * 2);
    const score = (teaches ? 50 : 0) + (free ? 25 : 0) + distance + rating;
    const reason = `${teaches ? "Teaches" : "Does not teach"} ${a.subject}, ${free ? "free" : "not free"} on ${a.day}, ${sub.km} km away, rated ${sub.rating}/5.`;
    ranked.push({ sub, score, reason });
  }
  ranked.sort((x, y) => y.score - x.score);
  return { ranked, blocked };
}
