import Link from "next/link";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import { PageHero, Section, Cta, PhotoRail } from "@/components/ui";
import { railImgs } from "@/lib/data";
import { Reveal } from "@/components/Motion";
import { solutions } from "@/lib/data";

export const metadata = { title: "Solutions" };
export default function Solutions() {
  return (<>
    <PageHero variant="band" title="Built around your industry." text="Same network, tuned to the way your goods behave." img="solutions/manufacturing" trail={[[null, "Solutions"]]} />
    <Section tone="snow">
      <div className="grid gap-px border-2 border-harbor bg-harbor md:grid-cols-6">
        {solutions.map((s, i) => (
          <Reveal key={s.slug} delay={i * 80} className={`bg-snow ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
            <Link href={`/solutions/${s.slug}`} className="group relative block h-full min-h-80 overflow-hidden text-snow">
              <Photo src={s.img} alt={s.name} className="absolute inset-0" img="transition duration-700 group-hover:scale-110" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-harbor via-harbor/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6"><h2 className="text-3xl font-extrabold">{s.name}</h2><p className="mt-1 text-sm text-snow/80">{s.line}</p><p className="mt-3 flex items-center gap-2 text-sm font-bold text-signal">Explore <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></p></div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
    <PhotoRail imgs={railImgs} />
    <Cta />
  </>);
}
