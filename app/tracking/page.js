import Tracker from "@/components/Tracker";
import Hero from "@/components/Hero";
import { Section } from "@/components/Blocks";

export const metadata = { title: "Tracking" };

export default function Page() {
  return (<><Hero variant="center" photo="tracking/highway" alt="Road running towards snowy mountains" title="Track your shipment" text="Enter the reference from your booking." /><Section className="relative z-10 !pt-0 -mt-16"><Tracker /></Section></>);
}
