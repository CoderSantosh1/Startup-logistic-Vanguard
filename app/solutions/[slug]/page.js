import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { solutions } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => solutions.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: solutions.find((s) => s.slug === slug)?.name };
}

function Points({ slug, points }) {
  if (slug === "retail") return (
    <div className="grid gap-5 md:grid-cols-3">
      {points.map((p, i) => <Reveal key={p} fx="flip" delay={i * 160}><div style={{ rotate: `${[-3, 1, 3][i]}deg` }} className="relative h-full rounded-b-3xl border border-sand bg-ivory px-7 pb-10 pt-14 text-center shadow-lg shadow-plum/5"><span aria-hidden="true" className="absolute left-1/2 top-4 size-5 -translate-x-1/2 rounded-full border-4 border-rose bg-cream" /><p className="font-display text-2xl font-bold">{p}</p></div></Reveal>)}
    </div>
  );
  if (slug === "healthcare") return (
    <div className="rounded-3xl bg-plum p-8 text-cream md:p-12">
      <svg viewBox="0 0 800 100" className="mb-8 w-full" aria-hidden="true"><path className="flow" d="M0 50h180l20-30 25 65 30-80 25 45h220l20-30 25 65 30-80 25 45h200" fill="none" stroke="#d8938a" strokeWidth="3" /></svg>
      <ul className="grid gap-6 md:grid-cols-3">{points.map((p, i) => <li key={p}><Reveal delay={i * 180}><p className="border-t border-cream/25 pt-5 font-display text-2xl">{p}</p></Reveal></li>)}</ul>
    </div>
  );
  return (
    <ol className="space-y-3">
      {points.map((p, i) => <li key={p} style={{ paddingRight: `${(2 - i) * 6}%` }}><Reveal fx="left" delay={i * 160}><p className="flex items-center gap-6 rounded-r-full bg-sand px-8 py-8 font-display text-2xl font-bold transition-colors hover:bg-rose md:text-3xl"><span aria-hidden="true" className="spin-slow text-4xl">⚙</span>{p}</p></Reveal></li>)}
    </ol>
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const [hero, cta] = { retail: ["arch", "ticket"], healthcare: ["diagonal", "photo"], manufacturing: ["center", "ribbon"] }[slug];
  return (
    <>
      <Hero variant={hero} photo={`solutions/${slug}`} alt={s.name} title={s.name} text={s.line}><Link href="/contact" className="btn btn-fill">Talk to a specialist</Link></Hero>
      <Section title="What changes for you"><Points slug={slug} points={s.points} /></Section>
      <Cta variant={cta} />
    </>
  );
}
