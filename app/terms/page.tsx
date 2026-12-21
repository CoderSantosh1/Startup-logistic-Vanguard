import { PageHero, Section } from "@/components/ui";

export const metadata = { title: "Terms" };
export default function Page() {
  return (<>
    <PageHero variant="stripe" title="Terms" text="Placeholder page. Have a lawyer write the real text before launch." trail={[[null, "Terms"]]} />
    <Section tone="snow"><p className="max-w-xl text-steel">This page is intentionally short. It marks where your Terms text will go.</p></Section>
  </>);
}
