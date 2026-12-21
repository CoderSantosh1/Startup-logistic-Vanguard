import Photo from "@/components/Photo";
import { PageHero, Section, Cta } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { cases } from "@/lib/data";

export const metadata = { title: "Case studies" };
export default function Cases() {
  return (<>
    <PageHero title="Case studies" text="Three sample stories showing how we plan. Replace them with approved results." img="case-studies/retail" trail={[["/about", "About"], [null, "Case studies"]]} />
    <Section tone="snow">
      <div className="space-y-px border-2 border-harbor bg-harbor">
        {cases.map((c, i) => (
          <Reveal key={c.title} fx={i % 2 ? "right" : "left"} className="bg-snow">
            <article className={`grid md:grid-cols-2 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
              <Photo src={c.img} alt={c.title} className="min-h-64" img="kenburns" />
              <div className="flex flex-col justify-center p-8 md:p-12"><p className="chip self-start">{c.sector}</p><h2 className="mt-4 text-3xl font-extrabold md:text-4xl">{c.title}</h2><p className="mt-4 border-l-4 border-signal pl-4 font-display text-2xl font-bold text-flame">{c.result}</p><p className="mt-2 text-sm text-steel">Sample result</p></div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
    <Cta />
  </>);
}
