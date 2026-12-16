import Link from "next/link";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { posts } from "@/lib/data";

export const metadata = { title: "Insights" };

export default function Page() {
  return (
    <>
      <Hero variant="frame" photo="services/customs-2" alt="Pen resting on a printed document" title="Insights" text="Short, useful notes on moving goods." />
      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} fx="flip" delay={i * 180} className={i ? "md:mt-20" : ""}>
              <Link href={`/insights/${p.slug}`} className="group block">
                <Photo src={`insights/${p.slug}`} alt="" className="h-80 rounded-3xl" img="transition duration-700 group-hover:scale-110 group-hover:rotate-1" />
                <h2 className="mt-5 text-2xl font-bold group-hover:text-rose-deep md:text-3xl">{p.title}</h2>
                <p className="mt-2 text-sm text-mute">{p.date}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <Cta />
    </>
  );
}
