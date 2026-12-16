import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";

export const metadata = { title: "Case studies" };
const cases = [["A fashion brand meets launch day", "Split shipment: first stock by air, the rest by sea.", "case-studies/retail"], ["A clinic supplier keeps cold chain", "Sensor logs shared at every handover.", "case-studies/health"], ["A factory avoids a line stop", "Backup road route booked before the port queue.", "case-studies/factory"]];

export default function Page() {
  return (
    <>
      <Hero variant="slats" photo="case-studies/retail" alt="Stacked shipping containers" title="Case studies" text="Example scenarios. Replace them with real client stories." />
      <Section>
        {cases.map(([t, d, img], i) => (
          <article key={t} className="sticky mb-8 grid overflow-hidden rounded-3xl border border-sand md:grid-cols-2" style={{ top: `${6 + i * 1.5}rem`, background: ["#fffdfa", "#ece2d4", "#f1d5cf"][i] }}>
            <div className="p-10 md:p-14"><h2 className="text-3xl font-bold">{t}</h2><p className="mt-4 text-mute">{d}</p></div>
            <Photo src={img} alt="" className="h-72 md:h-96" />
          </article>
        ))}
      </Section>
      <Cta variant="photo" />
    </>
  );
}
