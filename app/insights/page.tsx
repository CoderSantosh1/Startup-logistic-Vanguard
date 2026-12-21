import Link from "next/link";
import Photo from "@/components/Photo";
import { PageHero, Section, PhotoRail } from "@/components/ui";
import { railImgs } from "@/lib/data";
import { Reveal } from "@/components/Motion";
import { posts } from "@/lib/data";

export const metadata = { title: "Insights" };
export default function Insights() {
  const [lead, ...rest] = posts;
  return (<>
    <PageHero variant="stripe" title="Insights" text="Plain advice on moving goods well." trail={[[null, "Insights"]]} />
    <Section tone="snow">
      <Reveal><Link href={`/insights/${lead.slug}`} className="group grid border-2 border-harbor bg-fog md:grid-cols-[1.3fr_1fr]"><Photo src={lead.img} alt={lead.title} className="min-h-72" img="transition duration-700 group-hover:scale-105" /><div className="flex flex-col justify-center p-8"><p className="chip self-start">Latest</p><h2 className="mt-4 text-3xl font-extrabold md:text-4xl">{lead.title}</h2><p className="mt-3 text-sm text-steel">{lead.date}</p><p className="mt-4 font-bold text-flame group-hover:underline">Read article</p></div></Link></Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {rest.map((p, i) => <Reveal key={p.slug} delay={i * 90} fx="zoom"><Link href={`/insights/${p.slug}`} className="group block h-full border-2 border-harbor bg-fog transition hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-signal)]"><Photo src={p.img} alt={p.title} className="aspect-[16/10]" img="transition duration-700 group-hover:scale-110" /><div className="p-5"><h2 className="text-xl font-extrabold">{p.title}</h2><p className="mt-2 text-sm text-steel">{p.date}</p></div></Link></Reveal>)}
      </div>
    </Section>
    <PhotoRail imgs={railImgs} />
  </>);
}
