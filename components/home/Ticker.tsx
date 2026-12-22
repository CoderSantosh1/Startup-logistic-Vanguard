import Link from "next/link";
import Icon from "../Icon";
import { services } from "@/lib/data";

// Sliding band of services under the hero. The second copy only makes the loop seamless.
export default function Ticker() {
  return (
    <nav aria-label="Services" className="bg-harbor text-snow">
      <ul className="wrap flex flex-wrap justify-center gap-x-8 gap-y-3 py-4">
        {services.map((s) => (
          <li key={s.slug}><Link href={`/services/${s.slug}`} className="flex items-center gap-2 text-sm font-semibold hover:text-signal"><Icon name={s.icon} className="size-5 text-signal" />{s.name}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
