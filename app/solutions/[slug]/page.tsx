import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import { PageHero, Section, Heading, Cta, Banner } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { solutions, services } from "@/lib/data";

export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const s = solutions.find((x) => x.slug === slug); return { title: s?.name }; }

export default async function Solution({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = solutions.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const s = solutions[i];
  const picks = [services[i % services.length], services[(i + 2) % services.length], services[(i + 4) % services.length]];
  return (<>
    <PageHero variant={i % 2 ? "split" : "poster"} title={s.name} text={s.line} img={s.img} trail={[["/solutions", "Solutions"], [null, s.name]]} />
    <Section tone="snow">
      <Heading label="What you get" title="Three promises" />
      <ul className="grid gap-px border-2 border-harbor bg-harbor md:grid-cols-3">
        {s.points.map((p, n) => <Reveal key={p} delay={n * 90} className="bg-snow"><li className="flex h-full gap-4 p-7"><span className="flex size-9 shrink-0 items-center justify-center bg-signal"><Icon name="check" className="size-5" /></span><p className="font-display text-xl font-bold">{p}</p></li></Reveal>)}
      </ul>
    </Section>
    <Section>
      <Heading label="Services we pair with it" title="Where we usually start" />
      <div className="grid gap-6 md:grid-cols-3">
        {picks.map((p) => <Link key={p.slug} href={`/services/${p.slug}`} className="group border-2 border-harbor bg-snow transition hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-signal)]"><Photo src={p.img} alt={p.name} className="aspect-[16/9]" img="transition duration-700 group-hover:scale-110" /><div className="p-5"><h3 className="text-xl font-extrabold">{p.name}</h3><p className="text-sm text-steel">{p.line}</p></div></Link>)}
      </div>
    </Section>
    <Banner img={picks[0].img2} title={s.line} />
    <Cta title={`Planning ${s.name.toLowerCase()} freight?`} />
  </>);
}
