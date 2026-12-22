import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";
import Faq from "../Faq";

export default function Questions() {
  return (
    <section className="grid bg-fog lg:grid-cols-2">
      <div className="relative min-h-80">
        <Photo src="contact/lobby" alt="Office reception area" className="absolute inset-0" />
        <div className="absolute bottom-0 left-0 bg-signal p-6 md:p-8">
          <p className="font-display text-2xl font-extrabold">Still have a question?</p>
          <Link href="/contact" className="btn btn-line mt-4">Talk to us <Icon name="arrow" className="size-4" /></Link>
        </div>
      </div>
      <div className="px-6 py-16 md:px-16 md:py-24">
        <h2 className="mb-6 text-4xl font-extrabold leading-none md:text-5xl">Before you book.</h2>
        <Faq />
      </div>
    </section>
  );
}
