import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import Journey from "@/components/Journey";
import { PageHero, Section, Heading, Cta } from "@/components/ui";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Technology" };
const tools = [["eye", "One live map", "Every leg on one screen, updated as carriers report."], ["clock", "Date alerts", "A message when an arrival date moves, not after."], ["stamp", "Document check", "Invoices and packing lists compared before filing."], ["chip", "Open data", "Send bookings and receive events through simple connections."]];
export default function Technology() {
  return (<>
    <PageHero variant="band" title="Tools that tell you first." text="Our platform watches every leg so your team does not have to." img="technology/desk" trail={[[null, "Technology"]]} />
    <Section tone="snow">
      <Heading label="What it does" title="Four tools, one login" />
      <div className="grid gap-px border-2 border-harbor bg-harbor sm:grid-cols-2">
        {tools.map(([i, t, d], n) => <Reveal key={t} delay={n * 80} className="bg-snow"><div className="group h-full p-8 transition hover:bg-harbor hover:text-snow"><Icon name={i} className="size-10 text-flame group-hover:text-signal" /><h2 className="mt-5 text-2xl font-extrabold">{t}</h2><p className="mt-2 text-steel group-hover:text-snow/75">{d}</p></div></Reveal>)}
      </div>
    </Section>
    <Section><Heading label="A shipment's life" title="Scroll through a journey" /><Journey /></Section>
    <Cta />
  </>);
}
