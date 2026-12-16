import QuoteWizard from "@/components/QuoteWizard";
import Hero from "@/components/Hero";
import { Section } from "@/components/Blocks";

export const metadata = { title: "Get a Freight Quote" };

export default function Page() {
  return (<><Hero variant="porthole" photo="quote/calculator" alt="Calculator on squared paper" title="Get a freight quote" text="Three short steps." /><Section className="!pt-4"><QuoteWizard /></Section></>);
}
