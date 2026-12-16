import Globe from "@/components/Globe";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Global Network" };
const hubs = [["Mumbai", "UTC+5:30", "Sea and air"], ["Rotterdam", "UTC+1", "Sea and road"], ["Dubai", "UTC+4", "Air"], ["Singapore", "UTC+8", "Sea"], ["New York", "UTC−5", "Air and road"]];

export default function Page() {
  return (
    <>
      <Hero variant="full" photo="network/port" alt="Harbour crane barge at dusk" title="Global network" text="Ports, airports and road hubs that hand off cleanly." />
      <Section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">Spin the world</h2>
          <p className="mt-4 max-w-sm text-mute">Drag the globe to see how lanes connect.</p>
          <Reveal fx="zoom"><Photo src="network/globe" alt="Close view of a desk globe" className="mt-8 h-56 rounded-3xl" img="kenburns" /></Reveal>
        </div>
        <Globe />
      </Section>
      <Section title="Hub board">
        <div className="rounded-3xl bg-plum p-4 text-cream md:p-8">
          {hubs.map(([city, zone, mode], i) => (
            <Reveal key={city} delay={i * 90}>
              <div className="grid grid-cols-[1fr_auto] gap-3 border-b border-cream/15 py-4 md:grid-cols-3">
                <span className="flex flex-wrap gap-0.5"><span className="sr-only">{city}</span>{[...city].map((c, j) => <span key={j} aria-hidden="true" className="flap grid h-8 w-5 place-items-center rounded bg-cream/10 font-display md:w-6 md:text-lg" style={{ animationDelay: `${i * 0.15 + j * 0.06}s` }}>{c === " " ? "" : c}</span>)}</span>
                <span className="self-center text-right text-sm text-rose md:text-left">{mode}</span>
                <span className="hidden self-center text-right text-sm text-cream/60 md:block">{zone}</span>
              </div>
            </Reveal>
          ))}
          <p className="mt-4 text-xs text-cream/60">Standard time. Daylight saving not included.</p>
        </div>
      </Section>
      <Cta variant="photo" />
    </>
  );
}
