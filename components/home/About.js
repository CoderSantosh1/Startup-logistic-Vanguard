import Link from "next/link";
import Photo from "../Photo";
import { Reveal } from "../Motion";

export default function About() {
  return (
    <section className="wrap grid items-center gap-14 pt-28 md:grid-cols-2" aria-labelledby="about-title">
      <div className="relative pb-16 pr-12">
        <Reveal fx="wipe"><Photo src="about/team" alt="Team planning a shipment around a table" className="h-[26rem] rounded-3xl" img="par" /></Reveal>
        <Reveal fx="zoom" delay={250} className="absolute bottom-0 right-0 w-1/2">
          <Photo src="home/warehouse" alt="Stock being moved in a warehouse" className="aspect-square rounded-full border-8 border-cream" />
        </Reveal>
      </div>
      <Reveal fx="right">
        <h2 id="about-title" className="text-4xl font-bold md:text-5xl">About us</h2>
        <p className="mt-5 font-display text-2xl leading-snug">A logistics startup that tells you where your cargo is, and what happens next.</p>
        <p className="mt-4 text-mute">We plan ocean, air, road, storage and customs as one journey, with one named person responsible for it.</p>
        <ul className="mt-6 space-y-3 text-sm font-semibold">
          {["One booking for every mode", "Documents checked before cargo moves", "Charges listed line by line"].map((t) => (
            <li key={t} className="flex items-center gap-3"><span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-rose text-xs">✓</span>{t}</li>
          ))}
        </ul>
        <Link href="/about" className="btn btn-line mt-8">More about us</Link>
      </Reveal>
    </section>
  );
}
