import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { CtaBand, PageBanner } from "@/components/Sections";
import FaqTabs from "@/components/Faq";
import { faqs, paidSteps, paths, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get Paid to Care for a Loved One in Michigan",
  description: "Michigan's Home Help Program may allow eligible family members to become paid caregivers. Careland can help you understand the requirements and guide you through the process.",
  alternates: { canonical: "/get-paid-to-care" },
};

export default function GetPaid() {
  return (
    <>
      <PageBanner title="Get Paid To Care For A *Loved One* In Michigan" text="Already caring for a family member or loved one? Michigan's Home Help Program offers opportunities for eligible individuals to receive payment for caring for a loved one. Careland can help you understand the requirements and guide you through the process." crumbs={[{ label: "Programs", href: "/programs" }, { label: "Get Paid To Care" }]} img={site.img.dinner} pos="50% 40%" />

      <section className="section">
        <div className="wrap doc">
          <Reveal className="doc__media">
            <div className="doc__img"><Image src={site.img.privatePay} alt="A daughter caring for her mother at home" fill sizes="(max-width: 900px) 100vw, 520px" style={{ objectPosition: "45% 40%" }} /></div>
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow>Michigan Home Help Program</Eyebrow>
              <h2><Hl text="Already Helping A *Family Member?*" /></h2>
              <p className="lead-p">Many family members and other caregivers already provide hands-on care for a loved one — helping with bathing, dressing, mobility, meal preparation, personal care, and everyday activities that make independent living possible.</p>
              <p className="lead-p">Michigan&apos;s Home Help Program, administered by the Michigan Department of Health and Human Services (MDHHS), may allow certain eligible caregivers to receive payment for approved care services. Contact Careland Home Care and we&apos;ll help you understand your options and next steps.</p>
              <div className="note note--gold"><strong>Important:</strong> Eligibility is determined by MDHHS based on program rules. Careland can help you understand the process and next steps — we&apos;re here to guide you every step of the way.</div>
            </Reveal>
            <Reveal className="row-btns" delay={150}>
              <ArrowBtn href={site.phoneHref} variant="gold" icon="phone">Call {site.phone}</ArrowBtn>
              <ArrowBtn href="/programs/medicaid-home-help" variant="outline">About Michigan Home Help</ArrowBtn>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="dark section">
        <div className="wrap">
          <SectionHead light eyebrow="Step By Step" title="How The Process *Generally Works*" />
          <ol className="steps steps--five">
            {paidSteps.map((s, k) => (
              <Reveal as="li" key={s.title} className="step" delay={k * 90}>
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
          <SectionHead eyebrow="How Careland Can Help" title="Guidance At *No Cost* To You" text="Careland Home Care is an approved Michigan Medicaid Home Help provider. We work with families throughout Southeast Michigan to help them understand the Home Help process, determine appropriate next steps, complete the agency onboarding process where applicable, and coordinate approved home-care services." />
          <div className="ccards ccards--3">
            {paths.caring.items.slice(0, 3).map((c, k) => (
              <Reveal key={c.title} className="cinfo" delay={k * 80}>
                <span className="cinfo__icon"><Icon name={c.icon} size={26} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="center-p">We do not control Medicaid eligibility or MDHHS approval decisions. What we can do is walk you through the process, answer your questions, and help your family navigate the steps involved — at no cost to you.</p>

          <div className="duo">
            <Reveal className="duo__card">
              <Eyebrow>Which Describes Your Situation?</Eyebrow>
              <h3>I&apos;m Already Caring For A Loved One</h3>
              <p>You&apos;re already providing hands-on care and want to know whether you may be able to receive payment through Michigan&apos;s Home Help Program.</p>
              <ArrowBtn href={site.phoneHref} variant="gold" icon="phone">Learn If You May Qualify</ArrowBtn>
            </Reveal>
            <Reveal className="duo__card duo__card--dark" delay={100}>
              <Eyebrow light>Which Describes Your Situation?</Eyebrow>
              <h3>My Loved One Needs A Caregiver</h3>
              <p>Your family member needs in-home care and you&apos;re looking for a trusted, approved provider. Careland serves families throughout Southeast Michigan.</p>
              <ArrowBtn href="/request-care" variant="outline-light">Request Care</ArrowBtn>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap"><FaqTabs title="Paid Family *Caregiving* Questions" groups={{ "Paid Family Caregivers": faqs["Paid Family Caregivers"], "Michigan Home Help": faqs["Michigan Home Help"] }} limit={6} /></div>
      </section>

      <CtaBand title="Questions About *Michigan Home Help?*" text="Call us — we'll walk you through the process and help you understand your options at no cost. You can also learn more about how the Michigan Medicaid Home Help Program works." primary={{ label: "Michigan Home Help Program", href: "/programs/medicaid-home-help" }} />
    </>
  );
}
