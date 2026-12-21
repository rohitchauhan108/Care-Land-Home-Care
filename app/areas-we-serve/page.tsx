import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import SectionHead from "@/components/SectionHead";
import { CtaBand, PageBanner, PaymentOptions } from "@/components/Sections";
import { counties } from "@/lib/site";

export const metadata: Metadata = {
  title: "Areas We Serve — Home Care Across Southeast Michigan",
  description: "Careland Home Care provides non-medical home care across Metro Detroit, Southeast Michigan, Genesee County, Saginaw County, and surrounding service areas.",
  alternates: { canonical: "/areas-we-serve" },
};

export default function Areas() {
  return (
    <>
      <PageBanner title="Areas We *Serve*" text="Careland Home Care provides non-medical home care throughout the communities we serve in Michigan. Our caregivers assist with personal care, respite care, homemaking, companionship, and senior home care across Metro Detroit, Southeast Michigan, Genesee County, Saginaw County, and surrounding service areas." crumbs={[{ label: "Areas We Serve" }]} />

      <section className="section">
        <div className="wrap">
          <div className="orbit">
            <span className="orbit__ring" aria-hidden="true" />
            <div className="orbit__center">
              <SectionHead
                className="orbit__head"
                eyebrow="Our Service Areas"
                title="Home Care Across *Nine Counties*"
                text="Explore the Southeast Michigan counties we serve and the communities in each area."
              />
            </div>
            {counties.map((c, k) => {
              const a = (k / counties.length) * 2 * Math.PI - Math.PI / 2;
              const x = (50 + 43 * Math.cos(a)).toFixed(3);
              const y = (50 + 43 * Math.sin(a)).toFixed(3);
              return (
                <div key={c.name} className="orbit__slot" style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}>
                  <Reveal delay={k * 60}>
                    <a href={`#county-${k}`} className="orbit__item">
                      <span className="orbit__pin"><Icon name="pin" size={20} /></span>
                      <h3>{c.name.replace(" County", "")}<small>County</small></h3>
                    </a>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dark section">
        <div className="wrap">
          <SectionHead light eyebrow="Cities We Serve" title="Nine Counties Across *Southeast Michigan*" text="Choose your county to see the cities we serve. Don't see yours? Call us — we'll help." />
          <div className="counties relative">
            {counties.map((c, k) => (
              <Reveal key={c.name} id={`county-${k}`} as="details" className="county" delay={(k % 3) * 80} open>
                <summary>
                  <span><Icon name="map" size={20} className="absolute"/></span>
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
