import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Motion";
import { ArrowBtn, Hl } from "@/components/SectionHead";
import { CtaBand, PageBanner, PaymentOptions } from "@/components/Sections";
import FaqTabs from "@/components/Faq";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Pay for Home Care — Medicaid Home Help & Private Pay",
  description: "Careland accepts Michigan Medicaid Home Help, MI Coordinated Health, and Private Pay — so more families can access the care they deserve.",
  alternates: { canonical: "/programs" },
};

export default function Programs() {
  return (
    <>
      <PageBanner title="How To Pay For *Home Care*" text="Careland accepts Michigan Medicaid Home Help, MI Coordinated Health, and Private Pay — so more families can access the care they deserve. Not sure which applies to you? We'll help you figure it out." crumbs={[{ label: "Programs" }]} />

      <section className="section">
        <div className="wrap">
          <PaymentOptions title="Payment *Programs*" text="Whichever option fits your family, Careland coordinates the details so care can begin." />
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <Reveal className="strengthen">
            <div className="strengthen__img">
              <Image src="https://images.pexels.com/photos/8847303/pexels-photo-8847303.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="An elderly couple holding hands at home" fill sizes="(max-width: 900px) 100vw, 560px" />
            </div>
            <div className="strengthen__body">
              <p className="eyebrow eyebrow--light">Michigan Home Help Program</p>
              <h3><Hl text="Already Caring For *A Loved One?*" /></h3>
              <p>Michigan&apos;s Home Help Program may allow eligible caregivers to receive payment for the approved care they provide. Learn about becoming a paid caregiver through Michigan&apos;s Home Help Program.</p>
              <ArrowBtn href="/get-paid-to-care" variant="gold">Learn More</ArrowBtn>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <FaqTabs title="Paying For Care: *Your Questions*" groups={{ "Paying For Care": faqs["Paying For Care"], "Michigan Home Help": faqs["Michigan Home Help"], "MI Coordinated Health": faqs["MI Coordinated Health"] }} limit={6} />
        </div>
      </section>

      <CtaBand title="Not Sure Which *Program Applies?*" text="Select “Not Sure / Need Help” on our care request form and a coordinator will walk you through your options — at no cost and no obligation." />
    </>
  );
}
