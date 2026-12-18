import Hero from "@/components/Hero";
import BookingForm from "@/components/BookingForm";
import WhoWeHelp from "@/components/WhoWeHelp";
import WhatWeDo from "@/components/WhatWeDo";
import GoogleReviews from "@/components/GoogleReviews";
import Marquee from "@/components/Marquee";
import FaqTabs from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { AboutIntro, CareMap, CtaBand, ServicesShowcase } from "@/components/Sections";
import { faqs, paths, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="book" className="appt-wrap"><BookingForm /></section>

      <AboutIntro />
      <ServicesShowcase />
      <Marquee />
      <CareMap />

      {/* ——— Who we help (dark carousel) ——— */}
      <section className="dark section">
        <div className="wrap">
          <div className="split-head">
            <Reveal>
              <Eyebrow light>Real Caregivers. Real Families. Real Care.</Eyebrow>
              <h2 className="on-dark"><Hl text="Who *Benefits* From *Home Care?*" /></h2>
            </Reveal>
            <ArrowBtn href="/request-care" variant="outline-light">Request Care</ArrowBtn>
          </div>
          <WhoWeHelp />
        </div>
      </section>

      {/* ——— Which describes you? ——— */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Which Describes You?" title="Here For Families Who *Need Care* — And Those *Already Giving It*" text="We're here for both families who need care and those who are already providing it." />
          <WhatWeDo sets={[paths.need, paths.caring]} />
          <div className="duo">
            <Reveal className="duo__card">
              <Eyebrow>{paths.need.label}</Eyebrow>
              <h3>{paths.need.title}</h3>
              <p>{paths.need.text}</p>
              <ArrowBtn href={paths.need.cta.href} variant="gold">{paths.need.cta.label}</ArrowBtn>
            </Reveal>
            <Reveal className="duo__card duo__card--dark" delay={100}>
              <Eyebrow light>{paths.caring.label}</Eyebrow>
              <h3>{paths.caring.title}</h3>
              <p>{paths.caring.text}</p>
              <ArrowBtn href={paths.caring.cta.href} variant="outline-light">{paths.caring.cta.label}</ArrowBtn>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Testimonials ——— */}
      <section className="dark section" id="reviews">
        <div className="wrap">
          <Reveal className="greviews-head">
            <div className="greviews-head__text">
              <Eyebrow light>Verified Google Reviews</Eyebrow>
              <h2 className="on-dark"><Hl text="What Our *Clients* Are Saying On *Google*" /></h2>
              <p>Real, unedited reviews from the families we care for — pulled live from our Google Business Profile.</p>
            </div>
            <div className="greviews-head__aside">
              <a className="spinbadge spinbadge--static" href={site.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Read our reviews on Google">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                  <text><textPath href="#circ">• Verified Google Reviews • 5 Star Care </textPath></text>
                </svg>
                <span><Icon name="star" size={18} /></span>
              </a>
              <ArrowBtn href={site.mapsUrl} variant="gold">Read All On Google</ArrowBtn>
            </div>
          </Reveal>
          <Reveal delay={120}><GoogleReviews /></Reveal>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section className="section">
        <div className="wrap">
          <FaqTabs groups={{ "Home Care Services": faqs["Home Care Services"], "Paying For Care": faqs["Paying For Care"], "Paid Family Caregivers": faqs["Paid Family Caregivers"] }} limit={4} />
          <div className="center-btn"><ArrowBtn href="/faq" variant="outline">View All Questions</ArrowBtn></div>
        </div>
      </section>

      <CtaBand title="Ready To *Get Started?*" text="Contact us today for a free care consultation. We'll help you find the right care plan for your loved one." primary={{ label: "Request Care Today", href: "/request-care" }} />
    </>
  );
}
