import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";

// Full-width photo banner with a truck driving across its foot.
export default function Track() {
  return (
    <section className="relative flex min-h-[32rem] items-center overflow-hidden text-snow">
      <Photo src="tracking/highway" alt="Trucks on a highway" className="absolute inset-0" img="par" sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-harbor via-harbor/70 to-transparent" />
      <div className="wrap relative py-20">
        <h2 className="max-w-xl text-4xl font-bold leading-tight md:text-5xl">Track your shipment</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/tracking" className="btn btn-fill">Track a shipment</Link>
          <Link href="/technology" className="btn btn-light">Our platform</Link>
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-full pb-1"><Icon name="truck" className="cross size-12 text-signal" /></div>
    </section>
  );
}
