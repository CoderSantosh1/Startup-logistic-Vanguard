import Faq from "@/components/Faq";
import Photo from "@/components/Photo";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";

export const metadata = { title: "FAQ" };
export default function FaqPage() {
  return (<>
    <PageHero variant="stripe" title="Questions, answered." text="Short answers to the things people ask first." trail={[["/about", "About"], [null, "FAQ"]]} />
    <Section tone="snow">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Faq />
        <aside className="self-start border-2 border-harbor bg-fog">
          <Photo src="faq/notes" alt="Hands writing notes at a desk" className="aspect-[4/3]" />
          <div className="p-6"><h2 className="text-2xl font-extrabold">Still unsure?</h2><p className="mt-2 text-steel">Ask a coordinator. We reply within one working day.</p><Link href="/contact" className="btn btn-fill mt-5">Contact us</Link></div>
        </aside>
      </div>
    </Section>
  </>);
}
