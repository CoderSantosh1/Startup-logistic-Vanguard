import QuoteWizard from "@/components/QuoteWizard";
import Photo from "@/components/Photo";
import { PageHero, Section } from "@/components/ui";

export const metadata = { title: "Get a quote" };
export default function Quote() {
  return (<>
    <PageHero variant="stripe" title="Get a quote" text="Four quick steps. A coordinator replies within one working day." trail={[[null, "Get a quote"]]} />
    <Section tone="snow">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <QuoteWizard />
        <Photo src="quote/calculator" alt="Calculator and papers on a desk" className="hidden aspect-[3/4] border-2 border-harbor lg:block" img="kenburns" />
      </div>
    </Section>
  </>);
}
