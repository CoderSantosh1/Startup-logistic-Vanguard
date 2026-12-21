import Carbon from "@/components/Carbon";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import { PageHero, Section, Heading, Cta, Banner } from "@/components/ui";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Sustainability" };
const moves = [["rail", "Shift to rail", "Use trains where lanes allow."], ["ship", "Fuller containers", "Plan loads so less space travels empty."], ["leaf", "Cleaner reports", "Emissions shown on every shipment."]];
export default function Sustainability() {
  return (<>
    <PageHero variant="split" title="Lighter loads on the planet." text="We show the emissions of each option so you can choose with the numbers in view." img="sustainability/forest" trail={[[null, "Sustainability"]]} />
    <Section tone="snow"><Heading label="Try it" title="Estimate your shipment's emissions" /><Carbon /></Section>
    <Section tone="deep">
      <Heading light label="Our plan" title="Three moves" />
      <div className="grid gap-6 md:grid-cols-3">{moves.map(([i, t, d], n) => <Reveal key={t} delay={n * 90} fx="zoom"><div className="h-full border-2 border-snow/30 p-7"><Icon name={i} className="size-10 text-signal" /><h2 className="mt-5 text-2xl font-extrabold">{t}</h2><p className="mt-2 text-snow/75">{d}</p></div></Reveal>)}</div>
    </Section>
    <Section><div className="grid items-center gap-10 md:grid-cols-2"><Photo src="sustainability/wind" alt="Wind turbines on a hill" className="aspect-[4/3] border-2 border-harbor" img="kenburns" /><Heading label="Targets" title="Targets will appear here" text="Add your own dated, measurable climate goals once you have them." className="!mb-0" /></div></Section>
    <Cta />
  </>);
}
