import Link from "next/link";
import Tracker from "@/components/Tracker";
import Hero from "@/components/Hero";
import Logo from "@/components/Logo";
import Journey from "@/components/Journey";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Technology" };
const orbit = [["Your shop", 50, 12], ["Your ERP", 88, 50], ["Carriers", 50, 88], ["Customs", 12, 50]];
const perks = [["Alerts", "Hear about delays while there is time to act.", "bg-rose", "md:row-span-2"], ["Documents", "Every invoice and permit on the shipment.", "bg-sand", ""], ["API", "Send bookings from your own systems.", "bg-plum text-cream", ""]];

export default function Page() {
  return (
    <>
      <Hero variant="frame" photo="technology/desk" alt="Laptop, coffee and glasses on a wooden desk" title="One platform for every shipment" text="Orders, documents and positions in one place."><Link href="/tracking" className="btn btn-fill">Try tracking</Link></Hero>
      <Section title="What connects to what">
        <div className="relative mx-auto aspect-square w-full max-w-lg">
          <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-rose" />
          <div className="absolute inset-[32%] grid place-items-center rounded-full bg-plum font-display text-lg text-cream md:text-2xl"><Logo className="size-2/3" /></div>
          <ul className="spin-slow absolute inset-0">
            {orbit.map(([n, x, y]) => (
              <li key={n} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                <span className="spin-slow block whitespace-nowrap rounded-full border border-oak bg-ivory px-4 py-3 text-sm font-semibold" style={{ animationDirection: "reverse" }}>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Journey />
      <Section title="Live view"><Tracker /></Section>
      <Section title="What you get">
        <div className="grid gap-5 md:grid-cols-[2fr_1fr] md:grid-rows-2">
          {perks.map(([t, d, c, span], i) => (
            <Reveal key={t} fx="zoom" delay={i * 140} className={span}><div className={`flex h-full min-h-40 flex-col justify-end rounded-3xl p-8 ${c}`}><h3 className="text-3xl font-bold">{t}</h3><p className="mt-2 text-sm opacity-80">{d}</p></div></Reveal>
          ))}
        </div>
      </Section>
      <Cta variant="ribbon" />
    </>
  );
}
