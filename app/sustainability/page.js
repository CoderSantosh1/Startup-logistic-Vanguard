import Carbon from "@/components/Carbon";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Sustainability" };
const moves = [["Shift the mode", "Plan early and sail instead of fly."], ["Fill the box", "Consolidate part loads into full containers."], ["Shorten the leg", "Store stock closer to demand."]];

export default function Page() {
  return (
    <>
      <Hero variant="band" photo="sustainability/wind" alt="Wind turbines across flat farmland" title="Lower-carbon freight" text="See the footprint before you book." />
      <Section title="Carbon estimator"><Reveal fx="zoom"><Carbon /></Reveal></Section>
      <section className="relative mt-24 overflow-hidden py-24 text-cream">
        <Photo src="sustainability/forest" alt="" className="!absolute inset-0" img="par" sizes="100vw" />
        <div className="absolute inset-0 bg-plum/65" />
        <div className="wrap relative">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Three practical moves</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {moves.map(([t, d], i) => <Reveal key={t} fx="zoom" delay={i * 180}><div className="float mx-auto flex aspect-square max-w-72 flex-col justify-center rounded-[50%_0_50%_50%] border border-cream/40 bg-cream/10 p-8 text-center backdrop-blur" style={{ animationDelay: `${i * -2}s` }}><h3 className="text-2xl font-bold">{t}</h3><p className="mt-2 text-sm text-cream/85">{d}</p></div></Reveal>)}
          </div>
        </div>
      </section>
      <Cta title="Plan a greener route" />
    </>
  );
}
