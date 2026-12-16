import Link from "next/link";
import Comparer from "@/components/Comparer";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { services } from "@/lib/data";

export const metadata = { title: "Services" };

export default function Page() {
  return (
    <>
      <Hero variant="slats" photo="services/ocean-freight-2" alt="Stacked blue and red shipping containers" title="Freight services" text="Sea, air, road, storage and customs under one booking." />
      <Section>
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="group grid items-center gap-6 border-b border-sand py-10 md:grid-cols-2 md:gap-14">
            <Reveal fx="wipe" className={i % 2 ? "md:order-last" : ""}><Photo src={`services/${s.slug}`} alt="" className="h-72 rounded-3xl" img="transition duration-700 group-hover:scale-105" /></Reveal>
            <Reveal fx={i % 2 ? "left" : "right"}>
              <h2 className="text-3xl font-bold group-hover:text-rose-deep">{s.name}</h2>
              <p className="mt-3 max-w-sm text-mute">{s.line}</p>
              <span className="btn btn-line mt-6">{s.days}</span>
            </Reveal>
          </Link>
        ))}
      </Section>
      <Section title="Compare modes"><Comparer /></Section>
      <Cta />
    </>
  );
}
