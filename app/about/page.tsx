import Link from "next/link";
import Photo from "@/components/Photo";
import { PageHero, Section, Heading, Cta, Banner, PhotoRail } from "@/components/ui";
import { Reveal, CountUp } from "@/components/Motion";
import { stats, timeline, railImgs } from "@/lib/data";

export const metadata = { title: "About us" };
const values = [["Say it straight", "If a date will slip, you hear it first."], ["Fix, then explain", "Problems get solved before they get discussed."], ["Own the handover", "Every leg ends with a signature or a photo."]];

export default function About() {
  return (<>
    <PageHero variant="band" title="Built on the dock, run by planners." text="We started with two trucks and one customs desk. We still plan every shipment like it is our first." img="about/office" trail={[[null, "About us"]]} />
    <Section>
      <div className="grid gap-px border-2 border-harbor bg-harbor md:grid-cols-3">
        {stats.map((s) => <div key={s.label} className="bg-snow p-8"><p className="font-display text-6xl font-extrabold text-flame"><CountUp value={s.value} suffix={s.suffix} /></p><p className="mt-1 font-semibold">{s.label}</p></div>)}
      </div>
    </Section>
    <Banner img="network/port" title="Two trucks then. 140 countries now." tall />
    <Section tone="snow">
      <Heading label="Our path" title="A short history" />
      <ol className="relative ml-3 border-l-4 border-harbor">
        {timeline.map(([y, t], i) => (
          <Reveal key={y} delay={i * 80} fx="left"><li className="relative mb-8 pl-8 last:mb-0"><span aria-hidden="true" className="absolute -left-[14px] top-1 size-6 border-4 border-harbor bg-signal" /><p className="font-display text-2xl font-extrabold">{y}</p><p className="text-steel">{t}</p></li></Reveal>
        ))}
      </ol>
    </Section>
    <Section tone="deep">
      <Heading light label="What we stand for" title="Three habits" />
      <div className="grid gap-6 md:grid-cols-3">
        {values.map(([t, d], i) => <Reveal key={t} delay={i * 100} fx="zoom"><div className="h-full border-2 border-snow/30 p-7 transition hover:border-signal hover:bg-harbor"><h3 className="text-3xl font-extrabold">{t}</h3><p className="mt-3 text-snow/75">{d}</p></div></Reveal>)}
      </div>
    </Section>
    <Section>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Photo src="about/team" alt="Colleagues working together at a table" className="aspect-[4/3] border-2 border-harbor" img="kenburns" />
        <div><Heading label="People" title="Meet the people behind your cargo" text="Coordinators, brokers, planners and engineers in one team." /><Link href="/team" className="btn btn-fill">Meet the team</Link></div>
      </div>
    </Section>
    <PhotoRail imgs={railImgs} />
    <Cta />
  </>);
}
