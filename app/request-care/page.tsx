import type { Metadata } from "next";
import { Reveal } from "@/components/Motion";
import { RequestCareForm } from "@/components/QuickMessage";
import { Eyebrow, Hl } from "@/components/SectionHead";
import { PageBanner } from "@/components/Sections";
import { nextSteps, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Home Care in Southeast Michigan",
  description: "Fill out the form and a Careland care coordinator will reach out shortly to discuss your needs and build a personalized care plan.",
  alternates: { canonical: "/request-care" },
};

export default function RequestCare() {
  return (
    <>
      <PageBanner title="Request Home Care In *Southeast Michigan*" text="Fill out the form below and a Careland care coordinator will reach out shortly to discuss your needs and build a personalized care plan." crumbs={[{ label: "Request Care" }]} img={site.img.visit} pos="50% 40%" />

      <section className="section">
        <div className="wrap cmap cmap--req">
          <Reveal className="cmap__form">
            <Eyebrow>Get Started Today</Eyebrow>
            <h2><Hl text="Tell Us About Your *Care Needs*" /></h2>
            <RequestCareForm />
          </Reveal>
          <Reveal className="aside-card next-card" delay={100}>
            <h3>What Happens <span className="hl">Next?</span></h3>
            <ol className="next-list">
              {nextSteps.map((s, k) => (
                <li key={s.title}><span>{k + 1}</span><div><strong>{s.title}</strong><p>{s.text}</p></div></li>
              ))}
            </ol>
            <p>Prefer to talk now? Call us at <a href={site.phoneHref} className="hl">{site.phone}</a> — we&apos;re here to help.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
