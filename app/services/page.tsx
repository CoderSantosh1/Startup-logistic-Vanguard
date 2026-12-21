import Link from "next/link";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import Comparer from "@/components/Comparer";
import { PageHero, Section, Heading, Cta, Banner } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { services } from "@/lib/data";

export const metadata = { title: "Services" };
export default function Services() {
  return (<>
    <PageHero variant="poster" title="Seven ways to move and store." text="Pick one service or combine them into a single plan." img="services/ocean-freight" trail={[[null, "Services"]]} />
    <Section tone="snow">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 90} fx="zoom">
            <Link href={`/services/${s.slug}`} className="group block h-full border-2 border-harbor bg-fog transition hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-signal)]">
              <Photo src={s.img} alt={s.name} className="aspect-[16/10]" img="transition duration-700 group-hover:scale-110" />
              <div className="p-6"><div className="flex items-center justify-between"><Icon name={s.icon} className="size-8 text-flame" /><span className="chip-line text-steel">{s.days}</span></div><h2 className="mt-4 text-2xl font-extrabold">{s.name}</h2><p className="mt-2 text-sm text-steel">{s.line}</p><p className="mt-4 flex items-center gap-2 text-sm font-bold text-flame">Details <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></p></div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
    <Banner img="home/slide-3" title="Sea, sky, rail and road." action={["/quote", "Get a quote"]} />
    <Section><Heading label="Compare" title="Speed, cost and carbon at a glance" /><Comparer /></Section>
    <Cta />
  </>);
}
