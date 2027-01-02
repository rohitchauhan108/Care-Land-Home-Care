import type { Metadata } from "next";
import FaqTabs from "@/components/Faq";
import { ArrowBtn } from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { faqs, site, type Faq } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions About Home Care in Michigan",
  description: "Clear answers about non-medical home care, Medicaid coverage, paying for care, and supporting your family in Michigan.",
  alternates: { canonical: "/faq" },
};

const internalLinks: Record<string, string> = {
  "What is non-medical home care?": "/services",
  "What is personal care?": "/services/personal-care",
  "What are homemaker services?": "/services/homemaking",
  "What is respite care?": "/services/respite-care",
  "How do I pay for home care?": "/request-care",
  "What is private pay home care?": "/programs/private-pay",
  "Does insurance cover home care?": "/request-care",
  "Does Medicaid pay for home care?": "/programs/medicaid-home-help",
  "Does Careland Home Care accept Medicaid?": "/programs/medicaid-home-help",
  "What is the Michigan Home Help Program?": "/programs/medicaid-home-help",
  "Who qualifies for Home Help in Michigan?": "/programs/medicaid-home-help",
  "How do I apply for Home Help in Michigan?": "/programs/medicaid-home-help",
  "How long does it take to get approved for Home Help in Michigan?": "/programs/medicaid-home-help",
  "How many hours will Home Help pay for?": "/programs/medicaid-home-help",
  "How much does Michigan Home Help pay?": "/get-paid-to-care",
  "Who can be a paid caregiver under Michigan Home Help?": "/get-paid-to-care",
  "What's the difference between an individual Home Help caregiver and an agency caregiver in Michigan?": "/programs/medicaid-home-help",
  "What is MI Coordinated Health?": "/programs/mi-coordinated-health",
  "Who is eligible for MI Coordinated Health?": "/programs/mi-coordinated-health",
  "Is MI Coordinated Health available in Wayne County?": "/areas-we-serve",
  "Does MI Coordinated Health cover home care?": "/programs/mi-coordinated-health",
  "Medicaid Home Help vs. MI Coordinated Health: what's the difference?": "/programs/medicaid-home-help",
  "How do I get paid to take care of a family member in Michigan?": "/get-paid-to-care",
  "Can I get paid to take care of my mom or dad in Michigan?": "/get-paid-to-care",
  "Can I get paid to take care of my spouse in Michigan?": "/get-paid-to-care",
  "Do I need training to be a paid family caregiver in Michigan?": "/get-paid-to-care",
  "Does Careland Home Care help family caregivers get paid?": "/get-paid-to-care",
  "How do I get paid to take care of a family member in Detroit?": "/areas-we-serve",
  "How do I get paid to take care of a family member in Livonia?": "/areas-we-serve",
  "How do I choose a home care agency?": "/request-care",
};

const withLinks = (items: Faq[]) => items.map((faq) => {
  const href = internalLinks[faq.q];
  if (!href) throw new Error(`Missing FAQ link for: ${faq.q}`);
  return { ...faq, href };
});
const faqGroups: Record<string, Faq[]> = {
  "About Home Care Services": withLinks(faqs["Home Care Services"].filter((faq) => faq.q !== "How do I choose a home care agency?")),
  "Paying for Home Care": withLinks(faqs["Paying For Care"]),
  "Michigan Home Help Program": withLinks(faqs["Michigan Home Help"]),
  "MI Coordinated Health": withLinks(faqs["MI Coordinated Health"]),
  "Getting Paid as a Family Caregiver": withLinks(faqs["Paid Family Caregivers"]),
  "Choosing a Provider": withLinks(faqs["Home Care Services"].filter((faq) => faq.q === "How do I choose a home care agency?")),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: Object.values(faqGroups).flat().map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <PageBanner title="Frequently Asked *Questions*" text="Clear answers about non-medical home care, Medicaid coverage, paying for care, and supporting your family in Michigan." crumbs={[{ label: "FAQ" }]} />
      <section className="section">
        <div className="wrap">
          <FaqTabs groups={faqGroups} title="Home Care In Michigan, *Explained*" />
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
