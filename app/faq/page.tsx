import type { Metadata } from "next";
import FaqTabs from "@/components/Faq";
import { ArrowBtn } from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions About Home Care in Michigan",
  description: "Clear answers about non-medical home care, Medicaid coverage, paying for care, and supporting your family in Michigan.",
  alternates: { canonical: "/faq" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: Object.values(faqs).flat().map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <PageBanner title="Frequently Asked *Questions*" text="Clear answers about non-medical home care, Medicaid coverage, paying for care, and supporting your family in Michigan." crumbs={[{ label: "FAQ" }]} img={site.img.tea} pos="50% 50%" />
      <section className="section">
        <div className="wrap">
          <FaqTabs groups={faqs} title="Home Care In Michigan, *Explained*" />
          <div className="center-p">
            <h2>Still Have Questions?</h2>
            <p>Our team is happy to walk you through your options — no pressure, no obligation. Call us or request a free consultation online.</p>
          </div>
          <div className="center-btn row-btns">
            <ArrowBtn href="/request-care" variant="gold">Request Free Consultation</ArrowBtn>
            <ArrowBtn href={site.phoneHref} variant="outline" icon="phone">{site.phone}</ArrowBtn>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
