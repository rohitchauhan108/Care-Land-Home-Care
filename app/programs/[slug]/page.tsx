import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { ArrowBtn, Eyebrow, Hl } from "@/components/SectionHead";
import { AsideCard, CtaBand, PageBanner, SideNav } from "@/components/Sections";
import { programBySlug, programs, services } from "@/lib/site";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = programBySlug(slug);
  if (!p) return {};
  return { title: `${p.title} — Home Care in Michigan`, description: p.intro, alternates: { canonical: `/programs/${p.slug}` } };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = programBySlug(slug);
  if (!p) notFound();
  const covered = services.filter((s) => ["personal-care", "homemaking", "companionship"].includes(s.slug));

  return (
    <>
      <PageBanner title={p.slug === "private-pay" ? "Private Pay *Home Care*" : `${p.title.replace(/ Program$/, "")} *Program*`} text={p.intro} crumbs={[{ label: "Programs", href: "/programs" }, { label: p.short }]} img={p.img} pos="50% 45%" />

      <section className="section">
        <div className="wrap prose-wrap">
          <article className="prose">
            {p.slug === "medicaid-home-help" && <p className="badge-pill"><Icon name="shield" size={16} />Approved Michigan Medicaid Home Help Provider</p>}
            <Eyebrow>{p.kicker}</Eyebrow>
            <h2><Hl text={p.whatIsTitle} /></h2>
            {p.whatIs.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}

            <div className="two-boxes">
              <Reveal className="ibox">
                <h3>{p.listA.title}</h3>
                <ul className="ticks">{p.listA.items.map((h) => <li key={h}><Icon name="check" size={16} />{h}</li>)}</ul>
              </Reveal>
              <Reveal className="ibox ibox--dark" delay={100}>
                <h3>{p.listB.title}</h3>
                <ul className="ticks">{p.listB.items.map((h) => <li key={h}><Icon name="check" size={16} />{h}</li>)}</ul>
              </Reveal>
            </div>

            <h2><Hl text={p.slug === "medicaid-home-help" ? "How To Get Started *With Careland*" : "How To *Get Started*"} /></h2>
            <ol className="steps steps--compact">
              {p.steps.map((v, k) => (
                <li key={v.title} className="step">
                  <span className="step__num">{String(k + 1).padStart(2, "0")}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
            </ol>

            {p.slug === "medicaid-home-help" && (
              <>
                <h2><Hl text="Services Covered Under *Michigan Home Help*" /></h2>
                <p>When your loved one qualifies for Michigan&apos;s Home Help Program, Careland can provide the authorized services — including personal care, homemaking, and companionship. Learn more about each:</p>
                <div className="linkchips">
                  {covered.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}><Icon name={s.icon} size={18} />{s.title}<Icon name="arrow" size={15} /></Link>)}
                </div>
                <div className="note note--gold">
                  <h3><Hl text="Already Caring For *A Loved One?*" /></h3>
                  <p>Michigan&apos;s Home Help Program may allow certain eligible family members or loved ones to receive payment for the approved care they provide. Eligibility depends on the care recipient&apos;s Medicaid status, an MDHHS needs assessment, approved services, and whether the caregiver meets applicable program requirements.</p>
                  <p>Careland can help you understand the process and determine appropriate next steps — at no cost to you.</p>
                  <ArrowBtn href="/get-paid-to-care" variant="gold">Learn About Paid Family Caregiving</ArrowBtn>
                </div>
              </>
            )}
          </article>
          <div className="sidebar">
            <SideNav title="Payment Programs" current={`/programs/${p.slug}`} items={[...programs.map((x) => ({ label: x.title, href: `/programs/${x.slug}` })), { label: "Get Paid To Care", href: "/get-paid-to-care" }]} />
            <AsideCard />
          </div>
        </div>
      </section>

      <CtaBand title={p.closing.title} text={p.closing.text} />
    </>
  );
}
