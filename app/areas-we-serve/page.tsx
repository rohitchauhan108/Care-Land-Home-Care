import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import SectionHead from "@/components/SectionHead";
import { CtaBand, PageBanner, PaymentOptions } from "@/components/Sections";
import { counties, featuredAreas, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Areas We Serve — Home Care Across Southeast Michigan",
  description: "Careland Home Care provides non-medical home care across Metro Detroit, Southeast Michigan, Genesee County, Saginaw County, and surrounding service areas.",
  alternates: { canonical: "/areas-we-serve" },
};

export default function Areas() {
  return (
    <>
      <PageBanner title="Areas We *Serve*" text="Careland Home Care provides non-medical home care throughout the communities we serve in Michigan. Our caregivers assist with personal care, respite care, homemaking, companionship, and senior home care across Metro Detroit, Southeast Michigan, Genesee County, Saginaw County, and surrounding service areas." crumbs={[{ label: "Areas We Serve" }]} img={site.img.couple} pos="50% 50%" />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Featured Communities" title="Home Care *Close To Home*" />
          <div className="areacards">
            {featuredAreas.map((a, k) => (
              <Reveal key={a.city} className="areacard" delay={k * 70}>
                <span className="areacard__pin"><Icon name="pin" size={22} /></span>
                <h3>{a.city}<small>, MI</small></h3>
                <p>{a.note}</p>
                <Link href="/request-care">Request Care <Icon name="arrow" size={15} /></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="dark section">
        <div className="wrap">
          <SectionHead light eyebrow="Cities We Serve" title="Nine Counties Across *Southeast Michigan*" text="Choose your county to see the cities we serve. Don't see yours? Call us — we'll help." />
          <div className="counties">
            {counties.map((c, k) => (
              <Reveal key={c.name} as="details" className="county" delay={(k % 3) * 80} {...(k === 0 ? { open: true } : {})}>
                <summary>
                  <span><Icon name="map" size={20} /></span>
                  <strong>{c.name}</strong>
                  <small>{c.cities.length} cities</small>
                  <Icon name="chevD" size={18} />
                </summary>
                <ul>{c.cities.map((city) => <li key={city}>{city}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <PaymentOptions title="Payment Options *Throughout* Southeast Michigan" text="Wherever you are in Southeast Michigan, Careland accepts the same payment options — so more families can access the care they deserve." />
        </div>
      </section>

      <CtaBand title="Not Sure If We *Serve Your Area?*" text="Call us — if we can't serve you directly, we'll help connect you with the right resources in your community." />
    </>
  );
}
