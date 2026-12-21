import Globe from "@/components/Globe";
import Photo from "@/components/Photo";
import { PageHero, Section, Heading, Cta, Banner } from "@/components/ui";

export const metadata = { title: "Global network" };
export default function Network() {
  return (<>
    <PageHero variant="poster" title="140+ countries, one network." text="Hubs, ports and partners placed where your cargo needs them." img="network/port" trail={[[null, "Global network"]]} />
    <Section tone="dark"><Heading light label="Routes" title="Our busiest lanes" text="Move across the globe to see the sample routes." /><Globe /></Section>
    <Banner img="network/globe" title="Always one hub away." />
    <Cta />
  </>);
}
