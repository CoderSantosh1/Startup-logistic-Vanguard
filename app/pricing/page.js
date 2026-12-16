import Pricing from "@/components/Pricing";
import Hero from "@/components/Hero";
import { Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Pricing" };

export default function Page() {
  return (<><Hero variant="diagonal" photo="pricing/accounts" alt="Calculator and pen on financial sheets" title="Simple platform pricing" text="Start free. Upgrade when volume grows." /><Section className="text-center"><Reveal fx="flip"><Pricing /></Reveal></Section></>);
}
