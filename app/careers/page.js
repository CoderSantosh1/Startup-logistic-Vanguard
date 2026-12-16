import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Careers" };
const roles = [["Freight coordinator", "Mumbai", "Own bookings from pickup to delivery."], ["Customs specialist", "Rotterdam", "Keep declarations accurate and on time."], ["Frontend engineer", "Remote", "Build the tracking experience."]];
const strip = ["careers/work", "about/team", "home/warehouse", "faq/notes", "about/office"];

export default function Page() {
  return (
    <>
      <Hero variant="duo" photo="careers/work" photo2="faq/notes" alt="Colleagues working on laptops" title="Join the crew" text="Sample openings. Replace them with your own." />
      <div className="mt-10 overflow-hidden bg-plum py-5" aria-hidden="true">
        <div className="marquee flex w-max">{[...strip, ...strip].map((p, i) => <Photo key={i} src={p} alt="" sizes="320px" className="mx-2 h-52 w-80 rounded-xl" />)}</div>
      </div>
      <Section title="Open roles">
        {roles.map(([t, place, d], i) => (
          <Reveal key={t} fx="left" delay={i * 130}>
            <details name="role" className="group mb-4 rounded-[2rem] border border-sand bg-ivory px-8 py-6 open:border-rose">
              <summary className="flex cursor-pointer list-none flex-wrap justify-between gap-3"><span className="font-display text-xl font-bold">{t}</span><span className="text-sm text-mute">{place}</span></summary>
              <p className="rise mt-3 text-sm text-mute">{d}</p>
            </details>
          </Reveal>
        ))}
      </Section>
      <Section title="Apply" className="max-w-2xl"><ContactForm button="Send application" /></Section>
    </>
  );
}
