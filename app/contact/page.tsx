import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import QuickMessage from "@/components/QuickMessage";
import { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Careland Home Care. Call 734-325-9023 or email info@carelandhc.com. Serving Southeast Michigan, Monday–Friday 9 AM–5 PM.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const cards = [
    { icon: "phone", title: "Call Us", lines: [site.phone, "Every call is answered with compassion and care."], href: site.phoneHref, cta: "Call Now" },
    { icon: "mail", title: "Email Us", lines: [site.email, "Questions about services or starting care"], href: `mailto:${site.email}`, cta: "Send Email" },
    { icon: "pin", title: "Service Area", lines: ["Serving Southeast Michigan", "Metro Detroit, Genesee & Saginaw County"], href: "/areas-we-serve", cta: "Areas We Serve" },
    { icon: "clock", title: "Office Hours", lines: ["Monday–Friday, 9 AM–5 PM", "After-hours messages monitored"], href: "/request-care", cta: "Request Care" },
  ];
  return (
    <>
      <PageBanner title="Get In *Touch*" text="Whether you have questions about our services or are ready to start care, our team is ready to help." crumbs={[{ label: "Contact" }]} img={site.img.reading} />

      <section className="section">
        <div className="wrap">
          <div className="ccards">
            {cards.map((c, k) => (
              <Reveal key={c.title} className="cinfo" delay={k * 80}>
                <span className="cinfo__icon"><Icon name={c.icon} size={26} /></span>
                <h3>{c.title}</h3>
                {c.lines.map((l) => <p key={l}>{l}</p>)}
                <a href={c.href} className="cinfo__link">{c.cta} <Icon name="arrow" size={15} /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="appt-wrap appt-wrap--page"><BookingForm /></section>

      <section className="section">
        <div className="wrap cmap">
          <Reveal className="cmap__form">
            <Eyebrow>We&apos;re Here</Eyebrow>
            <h2><Hl text="Send Us A *Message*" /></h2>
            <p className="lead-p">&ldquo;Every call is answered with compassion and care.&rdquo; Send us a note and our team will get back to you.</p>
            <QuickMessage />
          </Reveal>
          <Reveal className="cmap__map" delay={100}>
            <iframe title="Map of the Careland Home Care service area in Southeast Michigan" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="cmap__pin"><ArrowBtn href={site.mapsUrl} variant="white" icon="pin">Find Us On Google</ArrowBtn></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
