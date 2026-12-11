import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { AboutIntro, CtaBand, PageBanner } from "@/components/Sections";
import Testimonials from "@/components/Testimonials";
import WhatWeDo from "@/components/WhatWeDo";
import { coreValues, nextSteps, site, whyChoose } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Careland Home Care",
  description: "Careland Home Care was founded on a simple belief: every person deserves to age with dignity, comfort, and independence at home. Serving Southeast Michigan, Metro Detroit, Genesee and Saginaw County.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageBanner title="About *Careland Home Care*" text="Care You Can Trust. People You Can Count On." crumbs={[{ label: "About" }]} img={site.img.hands} />

      <section className="section">
        <div className="wrap doc">
          <Reveal className="doc__media">
            <div className="doc__img"><Image src={site.img.companion} alt="A Careland caregiver sharing coffee and conversation with a client" fill sizes="(max-width: 900px) 100vw, 520px" style={{ objectPosition: "40% 40%" }} /></div>
            <div className="doc__badge">
              <Image src={site.img.emblem} alt="" width={56} height={52} />
              <span>Approved Michigan<br />Medicaid Home Help Provider</span>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow>Our Mission</Eyebrow>
              <h2><Hl text="Compassionate Care, *Close to Home*" /></h2>
              <p className="lead-p">Careland Home Care was founded on a simple belief: every person deserves to age with dignity, comfort, and independence — right in the place they call home.</p>
              <p className="lead-p">At Careland Home Care, we provide non-medical in-home care services that help seniors and adults with disabilities live safely and comfortably at home. Our caregivers are carefully selected, thoroughly trained, and matched to each client based on personality and care needs.</p>
              <p className="lead-p">We are proud to serve families throughout Southeast Michigan, Metro Detroit, Genesee County, Saginaw County, and the surrounding communities we serve. Our caregivers are more than employees; they are compassionate professionals who treat every client like family.</p>
            </Reveal>
            <Reveal as="ul" className="quals" delay={120}>
              {whyChoose.map((q) => (
                <li key={q.title}><span><Icon name="check" size={14} /></span>{q.title}</li>
              ))}
            </Reveal>
            <Reveal className="row-btns" delay={200}>
              <ArrowBtn href="/request-care" variant="gold">Request Care</ArrowBtn>
              <ArrowBtn href={site.phoneHref} variant="outline" icon="phone">{site.phone}</ArrowBtn>
            </Reveal>
          </div>
        </div>
      </section>

      <AboutIntro showButtons={false} />

      <section className="dark section">
        <div className="wrap">
          <SectionHead light eyebrow="How It Works" title="From First Call To *Care Begins*" />
          <ol className="steps">
            {nextSteps.map((s, k) => (
              <Reveal as="li" key={s.title} className="step" delay={k * 100}>
                <span className="step__num">{String(k + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Our Core Values" title="What We *Stand For*" text="“Where Comfort Meets Compassionate Care” — this isn't just our tagline, it's our daily promise to every client and family we serve." />
          <WhatWeDo sets={[{ label: "Our Values", center: "Our Values", items: coreValues }]} />
        </div>
      </section>

      <section className="dark section">
        <div className="wrap testi testi--narrow">
          <SectionHead light align="left" eyebrow="Verified Google Reviews" title="What Our *Clients Say*" />
          <Testimonials />
        </div>
      </section>

      <CtaBand title="Ready To *Learn More?*" text="Contact our care team today — we're happy to answer your questions and help you find the right care plan for your loved one." />
    </>
  );
}
