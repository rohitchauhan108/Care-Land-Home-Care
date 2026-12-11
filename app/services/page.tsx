import type { Metadata } from "next";
import FaqTabs from "@/components/Faq";
import { Reveal } from "@/components/Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { CtaBand, PageBanner, PaymentOptions, ServiceCard } from "@/components/Sections";
import WhoWeHelp from "@/components/WhoWeHelp";
import { faqs, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Care Services in Southeast Michigan",
  description: "Personal care, homemaking, companionship, respite care, senior home care and vision loss support across Southeast Michigan. Medicaid Home Help, MI Choice Waiver and Private Pay accepted.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageBanner title="Home Care *Services*" text="Compassionate, professional non-medical home care services for seniors and individuals throughout Southeast Michigan." crumbs={[{ label: "Services" }]} img={site.img.window} pos="50% 40%" />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What We Offer" title="Services *Designed* Around You" text="Every care plan is personalized. We match the right caregiver to your needs, schedule, and personality." />
          <div className="sgrid-all">
            {services.map((s, k) => (
              <Reveal key={s.slug} delay={(k % 3) * 90}><ServiceCard s={s} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <PaymentOptions />
          <div className="duo">
            <Reveal className="duo__card duo__card--dark">
              <Eyebrow light>Not Sure Which Service You Need?</Eyebrow>
              <h3><Hl text="Just *A Conversation*" /></h3>
              <p>Our care coordinators will assess your situation and recommend the right combination of services. There&apos;s no obligation — just a conversation.</p>
              <ArrowBtn href="/request-care" variant="gold">Request A Care Plan</ArrowBtn>
            </Reveal>
            <Reveal className="duo__card" delay={100}>
              <Eyebrow>Michigan Home Help Program</Eyebrow>
              <h3><Hl text="Already Caring For *A Loved One?*" /></h3>
              <p>Michigan&apos;s Home Help Program may allow eligible caregivers to receive payment for the approved care they provide.</p>
              <ArrowBtn href="/get-paid-to-care" variant="outline">Learn More</ArrowBtn>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="dark section">
        <div className="wrap">
          <SectionHead light align="left" eyebrow="Real Caregivers. Real Families. Real Care." title="Who *Benefits* From Home Care?" />
          <WhoWeHelp />
        </div>
      </section>

      <section className="section">
        <div className="wrap"><FaqTabs groups={{ "Home Care Services": faqs["Home Care Services"], "Paying For Care": faqs["Paying For Care"] }} /></div>
      </section>

      <CtaBand title="Ready To *Get Started?*" text="Contact us today for a free care consultation. We'll help you find the right care plan for your loved one." />
    </>
  );
}
