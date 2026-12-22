import HeroVideo from "./HeroVideo";

// A real ship leaving port, one centred headline, one job to do: track a shipment.
export default function Hero() {
  return (
    <section aria-label="Highlights" className="relative isolate flex min-h-[max(34rem,calc(100svh-7.5rem))] flex-col items-center justify-center overflow-hidden bg-harbor text-center text-snow">
      <HeroVideo />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-harbor/55" />

      <div className="wrap py-14">
        <h1 className="mx-auto max-w-4xl text-balance text-[clamp(2.75rem,6vw,5.25rem)] font-bold leading-[1.04] tracking-[-.02em]">
          <span className="hero-up block">Sea, air, rail and road freight</span>
        </h1>
        <p className="hero-up mx-auto mt-5 max-w-xl text-pretty text-lg md:text-xl" style={{ animationDelay: ".2s" }}>We move your cargo, clear it through customs and store it.</p>
        <form action="/tracking" className="hero-up mx-auto mt-9 flex max-w-xl flex-col gap-2 rounded-lg bg-snow p-2 sm:flex-row" style={{ animationDelay: ".4s" }}>
          <label htmlFor="hero-ref" className="sr-only">Shipment reference</label>
          <input id="hero-ref" name="ref" required placeholder="Shipment reference, e.g. VG-48213" className="field min-w-0 flex-1 text-harbor" />
          <button className="btn btn-fill shrink-0 justify-center">Track shipment</button>
        </form>
      </div>
      <a href="https://commons.wikimedia.org/wiki/File:Cargo_ship_Telmo_departs_the_Port_of_Cork,_Ireland.webm" target="_blank" rel="noreferrer" className="absolute bottom-2 right-3 text-[.65rem] text-snow/60 hover:text-snow">Video: FILMING CORK, CC BY 3.0, trimmed</a>
    </section>
  );
}
