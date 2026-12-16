import Icon from "../Icon";
import { Reveal } from "../Motion";

const reasons = [
  ["truck", "Live tracking", "Every handover shows up on your shipment page."],
  ["stamp", "Customs first", "Paperwork is reviewed before the goods leave."],
  ["box", "One partner", "Freight and warehousing on the same account."],
  ["leaf", "Lower carbon", "Compare the footprint of each mode before booking."],
];

export default function Why() {
  return (
    <section className="mt-28 rounded-[2.5rem] bg-plum py-24 text-cream" aria-labelledby="why-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal fx="left">
          <h2 id="why-title" className="text-4xl font-bold md:text-5xl">Why choose us</h2>
          <p className="mt-4 max-w-xs text-cream/70">Four habits that keep cargo moving and surprises small.</p>
          <div aria-hidden="true" className="relative mt-10 size-56">
            <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-rose/60"><span className="absolute -top-2 left-1/2 size-4 rounded-full bg-rose" /></div>
            <div className="absolute inset-8 rounded-full border border-cream/20" />
            <div className="absolute inset-0 grid place-content-center text-center"><span className="font-display text-5xl font-bold leading-none text-rose">24/7</span><span className="mt-2 text-xs text-cream/70">Global tracking</span></div>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map(([icon, title, text], i) => (
            <Reveal key={title} fx="flip" delay={i * 120} className={i % 2 ? "sm:translate-y-8" : ""}>
              <div className="group h-full rounded-t-[5rem] rounded-b-3xl border border-cream/15 bg-cream/5 p-8 pt-12 text-center transition duration-500 hover:-translate-y-2 hover:bg-cream hover:text-plum">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-rose text-plum transition duration-500 group-hover:rotate-[360deg]"><Icon name={icon} className="size-7" /></span>
                <h3 className="mt-5 text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-sm opacity-75">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
