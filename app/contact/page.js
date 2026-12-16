import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import { Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { brand } from "@/lib/data";

export const metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <Hero variant="band" photo="contact/lobby" alt="Bright office entrance lobby" title="Talk to the global team" text="Tell us what you need to move." />
      <Section className="relative z-10 !pt-0 -mt-20">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-sand bg-ivory shadow-2xl shadow-plum/10 md:grid-cols-[1fr_1.3fr]">
          <Reveal fx="left" className="bg-plum p-10 text-cream">
            <h2 className="text-3xl font-bold">Reach us directly</h2>
            <p className="mt-8 break-all font-display text-xl"><a href={`mailto:${brand.email}`} className="hover:text-rose">{brand.email}</a></p>
            <p className="mt-3 font-display text-xl">{brand.phone}</p>
          </Reveal>
          <div className="p-8 md:p-10"><ContactForm /></div>
        </div>
      </Section>
    </>
  );
}
