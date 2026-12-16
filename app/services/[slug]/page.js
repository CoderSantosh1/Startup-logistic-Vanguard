import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import Photo from "@/components/Photo";
import Steps from "@/components/Steps";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { services } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: services.find((s) => s.slug === slug)?.name };
}

const looks = { "ocean-freight": ["full", "photo"], "air-freight": ["diagonal", "ribbon"], "road-transport": ["center", "ticket"], warehousing: ["frame", "ribbon"], customs: ["porthole", "photo"] };

export default async function Page({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const [hero, cta] = looks[slug];
  return (
    <>
      <Hero variant={hero} photo={`services/${slug}`} alt={s.name} title={s.name} text={s.line}>
        <Link href="/quote" className="btn btn-fill">Get a Freight Quote</Link>
        <span className="btn btn-line !cursor-default">{s.days}</span>
      </Hero>
      <Section title="How it runs"><Steps layout={slug} steps={s.steps} /></Section>
      <section className="wrap grid items-stretch gap-6 pt-24 md:grid-cols-2">
        <Reveal fx="wipe"><Photo src={`services/${slug}-2`} alt="" className="h-full min-h-80 rounded-3xl" img="par" /></Reveal>
        <dl className="space-y-4">
          {s.specs.map(([k, v], i) => <Reveal key={k} fx="right" delay={i * 130}><div className="rounded-2xl border border-sand bg-ivory p-7 transition hover:border-rose"><dt className="text-sm text-mute">{k}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd></div></Reveal>)}
        </dl>
      </section>
      <Section title="Pair it with">
        <div className="flex flex-wrap gap-3">{services.filter((x) => x.slug !== slug).map((x) => <Link key={x.slug} href={`/services/${x.slug}`} className="btn btn-line"><Icon name={x.icon} className="size-4" />{x.name}</Link>)}</div>
      </Section>
      <Cta variant={cta} />
    </>
  );
}
