import { pages } from "@/lib/content";

export default function ContentPage({ slug }: { slug: string }) {
  const page = pages[slug];
  return (
    <article className="flex flex-col gap-3">
      <h1 className="text-2xl font-bold">{page.title}</h1>
      <p className="leading-relaxed text-slate-700">{page.body}</p>
    </article>
  );
}
