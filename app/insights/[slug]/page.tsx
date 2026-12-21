import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section, Cta } from "@/components/ui";
import { posts } from "@/lib/data";

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = posts.find((x) => x.slug === slug); return { title: p?.title }; }

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== slug).slice(0, 2);
  return (<>
    <PageHero variant="poster" title={p.title} text={p.date} img={p.img} trail={[["/insights", "Insights"], [null, "Article"]]} />
    <Section tone="snow">
      <div className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed">{p.body.map((t, i) => <p key={i} className={i === 0 ? "border-l-4 border-signal pl-5 font-display text-2xl font-bold leading-snug" : ""}>{t}</p>)}</div>
      <div className="mx-auto mt-14 grid max-w-2xl gap-4 border-t-2 border-harbor pt-8 sm:grid-cols-2">{more.map((m) => <Link key={m.slug} href={`/insights/${m.slug}`} className="border-2 border-harbor p-4 font-display text-lg font-bold transition hover:bg-signal">{m.title}</Link>)}</div>
    </Section>
    <Cta />
  </>);
}
