import Pricing from "@/components/Pricing";
import Photo from "@/components/Photo";
import { PageHero, Section, Cta } from "@/components/ui";

export const metadata = { title: "Pricing" };
export default function PricingPage() {
  return (<>
    <PageHero variant="band" title="Simple plans." text="Freight is quoted per shipment. Plans cover the tools and the people around it. Prices are samples." img="pricing/accounts" trail={[[null, "Pricing"]]} />
    <Section tone="snow"><Pricing /></Section>
    <Cta title="Need contract rates?" text="Ask for an enterprise quote." />
  </>);
}
