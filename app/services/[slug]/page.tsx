import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { AsideCard, CtaBand, PageBanner, PaymentOptions, ServiceCard, SideNav } from "@/components/Sections";
import { nextSteps, serviceBySlug, services, site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Southeast Michigan`,
    description: s.heroText,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const related = services.filter((r) => r.slug !== s.slug).slice(0, 3);
  const banners = [site.img.window, site.img.reading, site.img.tea, site.img.couple, site.img.visit, site.img.hands];
  const banner = banners[services.indexOf(s) % banners.length];

  return (
    <>
      <PageBanner title={`${s.title} *In Southeast Michigan*`} text={s.heroText} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} img={banner} pos="50% 40%" />

      <section className="section">
        <div className="wrap prose-wrap">
          <article className="prose">
            <div className="svc-hero">
              {s.img ? (
                <Image src={s.img} alt={`${s.title} with Careland Home Care`} fill sizes="(max-width: 900px) 100vw, 760px" style={{ objectPosition: "50% 35%" }} />
              ) : (
                <span className="svc-hero__art"><Icon name={s.icon} size={140} /><span className="svc-hero__tag">{s.tagline}</span></span>
              )}
            </div>
            <Eyebrow>{s.tagline}</Eyebrow>
            <h2><Hl text={s.whatIsTitle} /></h2>
            <p>{s.whatIs}</p>

            {s.whoBenefits && s.provides && (
              <div className="two-boxes">
                <Reveal className="ibox">
                  <h3>Who Benefits?</h3>
                  <ul className="ticks">{s.whoBenefits.map((h) => <li key={h}><Icon name="check" size={16} />{h}</li>)}</ul>
                </Reveal>
                <Reveal className="ibox ibox--dark" delay={100}>
                  <h3>{s.providesTitle ?? "What Our Caregivers Provide"}</h3>
                  <ul className="ticks">{s.provides.map((h) => <li key={h}><Icon name="check" size={16} />{h}</li>)}</ul>
                </Reveal>
              </div>
            )}

            {s.helpCards && (
              <>
                <h2><Hl text="How *We Help*" /></h2>
                <div className="helpgrid">
                  {s.helpCards.map((c, k) => (
                    <Reveal key={c.title} className="helpcard" delay={(k % 2) * 90}>
                      <span className="helpcard__num">{String(k + 1).padStart(2, "0")}</span>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                    </Reveal>
                  ))}
                </div>
              </>
            )}

            {s.partner && (
              <div className="note note--gold">
                <h3><Hl text={s.partner.title} /></h3>
                <p>{s.partner.text}</p>
              </div>
            )}

            {s.why && (
              <>
                <h2><Hl text={`Why Choose Careland For *${s.title}?*`} /></h2>
                <ul className="whylist">
                  {s.why.map((w) => <li key={w}><span><Icon name="check" size={14} /></span>{w}</li>)}
                  <li><span><Icon name="pin" size={14} /></span>Serving Southeast Michigan / Metro Detroit</li>
                </ul>
              </>
            )}

            <h2><Hl text="How To *Get Started*" /></h2>
            <ol className="steps steps--compact">
              {nextSteps.map((v, k) => (
                <li key={v.title} className="step">
                  <span className="step__num">{String(k + 1).padStart(2, "0")}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
            </ol>

            <div className="note">
              {s.title} is non-medical care. Our caregivers do not provide nursing care, administer medications, or perform medical procedures.
            </div>
            <div className="row-btns">
              <ArrowBtn href="/request-care" variant="gold">Request Care</ArrowBtn>
              <ArrowBtn href="/programs" variant="outline">How To Pay For Care</ArrowBtn>
            </div>
          </article>
          <div className="sidebar">
            <SideNav title="All Services" current={`/services/${s.slug}`} items={services.map((x) => ({ label: x.title, href: `/services/${x.slug}` }))} />
            <AsideCard />
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <PaymentOptions title="How To Pay For *Home Care*" text="Careland accepts several payment options — including government-funded programs that may cover your care at little or no cost." />
          <div className="split-head split-head--gap">
            <div><Eyebrow>Explore More</Eyebrow><h2><Hl text="Related *Services*" /></h2></div>
          </div>
          <div className="sgrid-all">
            {related.map((r) => <ServiceCard key={r.slug} s={r} />)}
          </div>
        </div>
      </section>

      <CtaBand title={s.closing.title} text={s.closing.text} />
    </>
  );
}
