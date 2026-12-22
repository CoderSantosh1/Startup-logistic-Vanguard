import Tracker from "@/components/Tracker";
import Photo from "@/components/Photo";
import { PageHero, Section } from "@/components/ui";

export const metadata = { title: "Tracking" };
export default function Tracking() {
  return (<>
    <PageHero variant="split" title="Track a shipment" text="Enter your reference to see the latest stops." img="tracking/highway" trail={[[null, "Tracking"]]} />
    <Section tone="snow"><Tracker /></Section>
  </>);
}
