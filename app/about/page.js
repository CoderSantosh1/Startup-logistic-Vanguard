import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";
import { CountUp, Reveal } from "@/components/Motion";
import { stats } from "@/lib/data";

export const metadata = { title: "About" };
const values = [["Say it early", "Bad news reaches you before the deadline does.", "about/office"], ["One owner", "A named person follows your shipment.", "about/handshake"], ["Show the price", "Charges are listed line by line.", "pricing/accounts"]];

export default function Page() {
  return (
    <>
      <Hero variant="polaroid" photo="about/team" photo2="about/office" alt="Team planning around a table" title="We make borders feel small" text="A logistics startup built on clear answers." />
      <section className="mt-16 bg-sand py-16">
        <div className="wrap grid gap-10 text-center md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} fx="zoom" delay={i * 150}>
              <div className="mx-auto grid size-52 place-content-center rounded-full border-2 border-dashed border-rose-deep/50">
                <p className="font-display text-5xl font-bold"><CountUp value={s.value} suffix={s.suffix} /></p><p className="text-mute">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Section title="How we work">
        <div className="space-y-20">
          {values.map(([t, d, img], i) => (
            <div key={t} className="grid items-center gap-8 md:grid-cols-2">
              <Reveal fx={i % 2 ? "right" : "left"} className={i % 2 ? "md:order-last" : ""}><Photo src={img} alt="" className={`h-80 ${i % 2 ? "rounded-l-full" : "rounded-r-full"}`} /></Reveal>
              <Reveal delay={150}><h3 className="text-3xl font-bold">{t}</h3><p className="mt-3 max-w-sm text-mute">{d}</p></Reveal>
            </div>
          ))}
        </div>
      </Section>
      <Cta variant="ribbon" />
    </>
  );
}
