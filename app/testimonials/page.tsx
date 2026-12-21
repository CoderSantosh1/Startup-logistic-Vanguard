import { PageHero, Section, Cta } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { quotes } from "@/lib/data";

export const metadata = { title: "Testimonials" };
export default function Testimonials() {
  return (<>
    <PageHero variant="band" title="Kind words, sample edition." text="These quotes are placeholders. Replace them with permission-checked words from real clients." trail={[[null, "Testimonials"]]} />
    <Section tone="snow">
      <div className="columns-1 gap-6 md:columns-2 [&>*]:mb-6">
        {[...quotes, ...quotes].map((q, i) => (
          <Reveal key={i} delay={(i % 2) * 90} fx="zoom" className="break-inside-avoid">
            <figure className={`border-2 border-harbor p-7 ${i % 3 === 0 ? "bg-signal" : "bg-fog"}`}><blockquote className="font-display text-2xl font-bold leading-snug">{q.text}</blockquote><figcaption className="mt-5 text-sm"><b>{q.who}</b>, {q.role}</figcaption></figure>
          </Reveal>
        ))}
      </div>
    </Section>
    <Cta />
  </>);
}
