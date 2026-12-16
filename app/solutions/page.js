import Link from "next/link";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { solutions } from "@/lib/data";

export const metadata = { title: "Solutions" };

export default function Page() {
  return (
    <>
      <Hero variant="duo" photo="solutions/manufacturing" photo2="solutions/healthcare" alt="Interlocking machine gears" title="Solutions by industry" text="Different cargo needs different rules." />
      <Section>
        <div className="flex flex-col gap-3 lg:h-[32rem] lg:flex-row">
          {solutions.map((s, i) => (
            <Reveal key={s.slug} delay={i * 140} className="flex min-h-72 flex-1 [transition-property:flex-grow,opacity,transform] lg:hover:flex-[2.2] lg:focus-within:flex-[2.2]">
              <Link href={`/solutions/${s.slug}`} className="group relative flex flex-1 flex-col justify-end overflow-hidden rounded-3xl p-8 text-cream">
                <Photo src={`solutions/${s.slug}`} alt="" className="!absolute inset-0" img="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                <span className="absolute inset-0 bg-gradient-to-t from-plum to-transparent" />
                <h2 className="relative text-2xl font-bold">{s.name}</h2>
                <p className="relative mt-2 text-sm opacity-85">{s.line}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <Cta variant="ribbon" />
    </>
  );
}
