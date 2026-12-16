import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "FAQ" };

export default function Page() {
  return (
    <>
      <Hero variant="arch" photo="faq/notes" alt="People taking notes at a table" title="Questions, answered" text="The short version." />
      <Section className="grid items-start gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal fx="left" className="md:sticky md:top-28"><Photo src="about/handshake" alt="" className="aspect-square rounded-[40%_60%_55%_45%]" img="kenburns" /></Reveal>
        <Reveal fx="right"><Faq /></Reveal>
      </Section>
      <Cta title="Still unsure?" variant="ribbon" />
    </>
  );
}
