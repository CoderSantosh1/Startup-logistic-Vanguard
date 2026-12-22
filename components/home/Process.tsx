import Photo from "../Photo";
import Icon from "../Icon";
import { Reveal } from "../Motion";

const steps = [
  ["box", "Pick up", "We collect from your door.", "services/warehousing"],
  ["stamp", "Clear", "Papers filed before arrival.", "services/customs"],
  ["ship", "Move", "Sea, air, rail or road.", "services/ocean-freight"],
  ["truck", "Deliver", "Signed proof in your inbox.", "services/road-transport"],
];

// Round photos zig-zag along a moving dashed route.
export default function Process() {
  return (
    <section className="bg-fog py-20 md:py-28">
      <div className="wrap">
        <h2 className="mx-auto max-w-2xl text-center text-4xl font-extrabold leading-none md:text-6xl">From your door to theirs.</h2>
        <div className="relative mt-14">
          <svg aria-hidden="true" viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-x-0 top-12 hidden h-44 w-full lg:block">
            <path d="M150 50 C 300 50, 300 150, 450 150 S 600 50, 750 50 S 900 150, 1050 150" fill="none" stroke="var(--color-signal)" strokeWidth="3" vectorEffect="non-scaling-stroke" className="flow" />
          </svg>
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([icon, title, text, img], i) => (
              <li key={title} className={i % 2 ? "lg:mt-24" : ""}>
                <Reveal fx="zoom" delay={i * 120} className="group text-center">
                  <div className="relative mx-auto size-48">
                    <Photo src={img} alt={title} className="size-full rounded-full border-4 border-harbor" img="transition duration-700 group-hover:scale-110" sizes="12rem" />
                    <span className="absolute bottom-0 right-2 flex size-14 items-center justify-center rounded-full border-4 border-fog bg-signal transition group-hover:rotate-12"><Icon name={icon} className="size-6" /></span>
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold">{i + 1}. {title}</h3>
                  <p className="mt-1 text-sm text-steel">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
