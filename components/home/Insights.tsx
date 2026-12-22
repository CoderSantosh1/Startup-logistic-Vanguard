"use client";
import { useState } from "react";
import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";
import { posts } from "@/lib/data";

// Headline list; the large photo follows the row under the pointer.
export default function Insights() {
  const [i, setI] = useState(0);
  return (
    <section className="bg-snow py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="mb-8 text-4xl font-extrabold leading-none md:text-6xl">From the desk.</h2>
          <ul className="border-t-2 border-harbor">
            {posts.map((p, n) => (
              <li key={p.slug} onMouseEnter={() => setI(n)} onFocus={() => setI(n)} className="border-b-2 border-harbor">
                <Link href={`/insights/${p.slug}`} className="group flex items-center gap-4 py-5">
                  <Photo src={p.img} alt="" className="size-20 shrink-0 lg:hidden" sizes="5rem" />
                  <span className="flex-1"><span className="block text-xs text-steel">{p.date}</span><span className="font-display text-xl font-bold transition group-hover:text-flame md:text-3xl">{p.title}</span></span>
                  <Icon name="arrow" className="size-6 shrink-0 -rotate-45 text-flame transition group-hover:rotate-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Photo key={i} src={posts[i].img} alt={posts[i].title} className="doors hidden min-h-96 border-2 border-harbor lg:block" sizes="40vw" />
      </div>
    </section>
  );
}
