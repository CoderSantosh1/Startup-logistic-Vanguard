import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHero, Section, Heading, Cta } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { reasons } from "@/lib/data";

export const metadata = { title: "Why choose us" };
const rows: [string, boolean, boolean][] = [["Quote with cut-offs shown", true, false], ["One tracking page for every leg", true, false], ["Documents checked before departure", true, false], ["Named coordinator", true, false], ["Emissions on every shipment", true, false]];
export default function Why() {
  return (<>
    <PageHero variant="stripe" title="Why shippers stay." text="Four habits, and how they compare with a typical forwarder." trail={[[null, "Why choose us"]]} />
    <Section tone="snow">
      <div className="grid gap-6 md:grid-cols-2">
        {reasons.map((r, i) => <Reveal key={r.title} delay={(i % 2) * 90} fx={i % 2 ? "right" : "left"}><div className="flex h-full gap-5 border-2 border-harbor bg-fog p-7"><Icon name={r.icon} className="size-12 shrink-0 text-flame" /><div><h2 className="text-2xl font-extrabold">{r.title}</h2><p className="mt-2 text-steel">{r.text}</p></div></div></Reveal>)}
      </div>
    </Section>
    <Section>
      <Heading label="Side by side" title="What you get" />
      <div role="table" className="border-2 border-harbor bg-snow">
        <div role="row" className="grid grid-cols-[1fr_5rem_5rem] bg-harbor p-4 text-sm font-bold text-snow md:grid-cols-[1fr_9rem_9rem]"><span role="columnheader">Feature</span><span role="columnheader" className="text-signal">Us</span><span role="columnheader">Typical</span></div>
        {rows.map(([t, a, b]) => <div role="row" key={t} className="grid grid-cols-[1fr_5rem_5rem] items-center border-t border-mist p-4 md:grid-cols-[1fr_9rem_9rem]"><span role="cell" className="font-semibold">{t}</span><span role="cell"><Icon name="check" className="size-6 text-flame" /><span className="sr-only">Yes</span></span><span role="cell" className="text-steel">{b ? "Yes" : "Sometimes"}</span></div>)}
      </div>
      <p className="mt-3 text-xs text-steel">Comparison is a sample. Adjust it to match what you can prove.</p>
    </Section>
    <Cta />
  </>);
}
