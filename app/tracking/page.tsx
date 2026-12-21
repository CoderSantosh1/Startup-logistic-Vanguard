import Tracker from "@/components/Tracker";
import Photo from "@/components/Photo";
import { PageHero, Section } from "@/components/ui";

export const metadata = { title: "Tracking" };
export default function Tracking() {
  return (<>
    <PageHero variant="split" title="Where is my cargo?" text="Enter a reference to see the latest stops. This demo shows sample data." img="tracking/highway" trail={[[null, "Tracking"]]} />
    <Section tone="snow"><Tracker /></Section>
  </>);
}
