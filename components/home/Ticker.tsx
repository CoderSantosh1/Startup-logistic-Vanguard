import Link from "next/link";
import Icon from "../Icon";
import { services } from "@/lib/data";

// Sliding band of services under the hero. The second copy only makes the loop seamless.
export default function Ticker() {
  return (
    <div className="overflow-hidden border-y-4 border-signal bg-harbor text-snow">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex">
            {services.map((s) => (
              <li key={s.slug}><Link tabIndex={copy ? -1 : undefined} href={`/services/${s.slug}`} className="flex items-center gap-3 px-8 py-5 font-display text-2xl font-bold transition hover:text-signal"><Icon name={s.icon} className="size-7 text-signal" />{s.name}</Link></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
