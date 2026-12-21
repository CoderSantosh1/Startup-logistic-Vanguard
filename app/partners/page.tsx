import Icon from "@/components/Icon";
import { PageHero, Section, Heading, Cta, PhotoRail } from "@/components/ui";
import { railImgs } from "@/lib/data";
import { Reveal } from "@/components/Motion";
import { partners } from "@/lib/data";

export const metadata = { title: "Partners" };
export default function Partners() {
  return (<>
    <PageHero variant="poster" title="Partners on every leg" text="Carriers, brokers and technology teams we trust with your cargo." img="network/port" trail={[["/about", "About"], [null, "Partners"]]} />
    <Section tone="snow">
      <Heading label="Who we work with" title="Six kinds of partner" text="Partner names are left out of this demo. Add logos where the tiles show a placeholder." />
      <div className="grid gap-px border-2 border-harbor bg-harbor md:grid-cols-2 lg:grid-cols-3">
        {partners.map((p, i) => (
          <Reveal key={p.group} delay={(i % 3) * 80} className="bg-snow">
            <article className="group h-full p-7 transition hover:bg-signal"><Icon name={p.icon} className="size-10 text-flame transition group-hover:text-harbor" /><h2 className="mt-6 text-2xl font-extrabold">{p.group}</h2><p className="mt-2 text-steel group-hover:text-harbor">{p.text}</p><div className="mt-6 flex h-12 items-center justify-center border-2 border-dashed border-mist text-xs font-bold text-steel group-hover:border-harbor group-hover:text-harbor">Partner logo</div></article>
          </Reveal>
        ))}
      </div>
    </Section>
    <PhotoRail imgs={railImgs} />
    <Cta title="Run a carrier or brokerage?" text="Tell us about your network." />
  </>);
}
