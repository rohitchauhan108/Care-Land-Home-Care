import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { CareerForm } from "@/components/QuickMessage";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { careerBenefits, careersApplyUrl, hiringSteps, openPositions, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers — Caregiver Jobs In Michigan",
  description: "Join the Careland Home Care team. Competitive pay, flexible schedules, and paid training for Home Care Aides, CNAs, and Companion Caregivers across Southeast Michigan.",
  alternates: { canonical: "/careers" },
};

export default function Careers() {
  return (
    <>
      <PageBanner
        title="Join *Our Team*"
        text="Make a difference every day. Build a rewarding career bringing compassionate care to families across Southeast Michigan."
        crumbs={[{ label: "Careers" }]}
        img={site.img.visit}
        pos="50% 30%"
      />

      {/* ——— Intro ——— */}
      <section className="section">
        <div className="wrap cintro">
          <Reveal className="cintro__media">
            <div className="cintro__img"><Image src={site.img.companion} alt="A Careland caregiver sharing a warm moment with a client" fill sizes="(max-width: 900px) 100vw, 560px" /></div>
            <div className="cintro__badge">
              <span><Icon name="heart" size={22} /></span>
              <p><strong>Caregivers First</strong>The heart of everything we do</p>
            </div>
          </Reveal>
          <Reveal className="cintro__text" delay={100}>
            <Eyebrow>Careers At Careland</Eyebrow>
            <h2><Hl text="Make A *Difference* Every Day" /></h2>
            <p className="lead-p">At Careland, our caregivers are the heart of everything we do. If you are compassionate, dependable and love helping people, we&apos;d love to hear from you.</p>
            <ul className="cintro__list">
              <li><Icon name="check" size={16} /> No experience? We provide full, paid training.</li>
              <li><Icon name="check" size={16} /> Full-time, part-time and weekend shifts.</li>
              <li><Icon name="check" size={16} /> A coordinator team that has your back.</li>
            </ul>
            <div className="row-btns">
              <ArrowBtn href={careersApplyUrl} variant="gold">Apply Now</ArrowBtn>
              <ArrowBtn href="#positions" variant="outline">View Open Roles</ArrowBtn>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— Benefits ——— */}
      <section className="dark section">
        <div className="wrap">
          <SectionHead light eyebrow="Why Careland" title="A Team That *Takes Care Of You*" text="We look after our caregivers the way they look after our clients." />
          <div className="cbenefits">
            {careerBenefits.map((b, k) => (
              <Reveal key={b.title} className="cbenefit" delay={(k % 3) * 90}>
                <span className="cbenefit__ico"><Icon name={b.icon} size={26} /></span>
                <span className="cbenefit__num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Open positions ——— */}
      <section className="section" id="positions">
        <div className="wrap">
          <SectionHead eyebrow="Open Positions" title="Current *Opportunities*" text="Find the role that fits you — then apply in minutes." />
          <div className="jobs">
            {openPositions.map((j, k) => (
              <Reveal key={j.title} className="job" delay={k * 90}>
                <div className="job__top">
                  <span className="job__ico"><Icon name={j.icon} size={24} /></span>
                  <em>{j.tag}</em>
                </div>
                <h3>{j.title}</h3>
                <div className="job__meta">
                  <span><Icon name="clock" size={14} /> {j.type}</span>
                  <span><Icon name="pin" size={14} /> {j.location}</span>
                </div>
                <p>{j.text}</p>
                <a className="job__cta" href={j.href} target="_blank" rel="noopener noreferrer">
                  Apply For This Role <span><Icon name="arrow" size={16} /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Apply ——— */}
      <section className="section capply-wrap" id="apply">
        <div className="wrap capply">
          <Reveal className="capply__form">
            <Eyebrow>Apply Today</Eyebrow>
            <h2><Hl text="Ready To Join The *Careland Team?*" /></h2>
            <p className="lead-p">Fill out the form below and a member of our team will be in touch within one business day.</p>
            <CareerForm />
          </Reveal>
          <Reveal className="capply__aside" delay={100}>
            <h3>How Hiring <span className="hl">Works</span></h3>
            <ol className="hsteps">
              {hiringSteps.map((s, k) => (
                <li key={s.title}>
                  <span>{k + 1}</span>
                  <div><strong>{s.title}</strong><p>{s.text}</p></div>
                </li>
              ))}
            </ol>
            <div className="capply__contact">
              <p>Questions about working with us?</p>
              <a href={site.phoneHref}><Icon name="phone" size={16} /> {site.phone}</a>
              <a href={`mailto:${site.email}`}><Icon name="mail" size={16} /> {site.email}</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— Not looking for a job? ——— */}
      <section className="section section--tight">
        <div className="wrap">
          <Reveal className="cfamily">
            <span className="cfamily__ico"><Icon name="hand" size={30} /></span>
            <div>
              <h2><Hl text="Not Looking For *A Job?*" /></h2>
              <p>If you&apos;re already caring for a family member, you may be able to get paid for that care through Michigan&apos;s Home Help Program, subject to eligibility.</p>
            </div>
            <ArrowBtn href="/get-paid-to-care" variant="gold">Learn About Paid Family Caregiving</ArrowBtn>
          </Reveal>
        </div>
      </section>
    </>
  );
}
