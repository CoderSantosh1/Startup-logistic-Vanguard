import { PageHero, Section } from "@/components/ui";

export const metadata = { title: "Privacy" };
export default function Page() {
  return (<>
    <PageHero variant="stripe" title="Privacy" text="Placeholder page. Have a lawyer write the real text before launch." trail={[[null, "Privacy"]]} />
    <Section tone="snow"><p className="max-w-xl text-steel">This page is intentionally short. It marks where your Privacy text will go.</p></Section>
  </>);
}
