import ContactForm from "@/components/ContactForm";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import { PageHero, Section } from "@/components/ui";
import { brand } from "@/lib/data";

export const metadata = { title: "Contact" };
export default function Contact() {
  return (<>
    <PageHero variant="stripe" title="Say hello." text="Tell us what you ship and where it goes." trail={[[null, "Contact"]]} />
    <Section tone="snow">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <ContactForm />
        <aside className="self-start border-2 border-harbor bg-fog">
          <Photo src="contact/lobby" alt="Bright office lobby" className="aspect-[16/10]" />
          <ul className="space-y-4 p-6">
            <li className="flex gap-3"><Icon name="person" className="text-flame" /><span>{brand.email}</span></li>
            <li className="flex gap-3"><Icon name="clock" className="text-flame" /><span>{brand.phone}</span></li>
            <li className="flex gap-3"><Icon name="pin" className="text-flame" /><span>Add your office address here</span></li>
          </ul>
        </aside>
      </div>
    </Section>
  </>);
}
