import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Counter, Reveal } from "./Motion";
import SectionHead, { ArrowBtn, Eyebrow, Hl } from "./SectionHead";
import { counties, programs, services, site, whyChoose, type Service } from "@/lib/site";

/* ---------- About intro: photo collage + copy, then stats ---------- */
export function AboutIntro({ showButtons = true }: { showButtons?: boolean }) {
  const stats = [
    { to: services.length, suffix: "", title: "Home Care Services", text: "Personal care, homemaking, companionship, respite, senior care and vision loss support." },
    { to: programs.length, suffix: "", title: "Ways To Pay", text: "Michigan Medicaid Home Help, MI Choice Waiver and Private Pay." },
    { to: counties.length, suffix: "", title: "Counties Served", text: "Metro Detroit, Southeast Michigan, Genesee and Saginaw County." },
    { to: 1, suffix: "", title: "Business Day Callback", text: "Expect a call within one business day to discuss your needs." },
  ];
  return (
    <section className="about section" id="about">
      <div className="wrap">
        <div className="about2">
          <Reveal className="about2__media">
            <div className="about2__main">
              <Image src={site.img.companion} alt="A Careland caregiver sharing coffee and conversation with a client at home" fill sizes="(max-width: 980px) 90vw, 560px" style={{ objectPosition: "45% 40%" }} />
            </div>
            <div className="about2__sub">
              <Image src={site.img.hands} alt="A caregiver gently holding a client's hands" fill sizes="(max-width: 980px) 45vw, 280px" style={{ objectPosition: "50% 55%" }} />
            </div>
            <div className="about2__badge">
              <span className="about2__badge-logo"><Image src={site.img.emblem} alt="" width={44} height={41} /></span>
              <span><strong>Rooted In Michigan</strong><small>Serving Southeast Michigan &amp; Metro Detroit</small></span>
            </div>
          </Reveal>

          <Reveal className="about2__body" delay={120}>
            <Eyebrow>About Careland Home Care</Eyebrow>
            <h2 className="about2__title"><Hl text="Care That Lets Your Loved One *Stay Home*" /></h2>
            <p className="about2__lead">Every person deserves to age with dignity, comfort and independence — right in the place they call home.</p>
            <p>Careland provides compassionate, non-medical home care for seniors and individuals across Southeast Michigan. Our caregivers are more than employees — they treat every client like family.</p>
            <ul className="about2__list">
              <li><Icon name="check" size={14} />Screened, trained and insured caregivers</li>
              <li><Icon name="check" size={14} />Medicaid Home Help &amp; MI Choice Waiver accepted</li>
              <li><Icon name="check" size={14} />Care plans built around your family&apos;s routine</li>
            </ul>
            {showButtons && (
              <div className="about2__btns">
                <ArrowBtn href="/about" variant="gold">About Careland</ArrowBtn>
                <ArrowBtn href={site.phoneHref} variant="outline" icon="phone">{site.phone}</ArrowBtn>
              </div>
            )}
          </Reveal>
        </div>

        <div className="stats4">
          {stats.map((s, k) => (
            <Reveal key={s.title} className="stat4" delay={k * 90}>
              <strong><Counter to={s.to} suffix={s.suffix} /></strong>
              <h3>{s.title}</h3>
              <span className="dotline" aria-hidden="true" />
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Service card ---------- */
export function ServiceCard({ s, tall = false }: { s: Service; tall?: boolean }) {
  return (
    <Link href={`/services/${s.slug}`} className={`scard ${tall ? "scard--tall" : ""} ${s.img ? "" : "scard--noimg"}`}>
      {s.img ? (
        <Image src={s.img} alt={`${s.title} with Careland Home Care`} fill sizes="(max-width: 700px) 100vw, 420px" />
      ) : (
        <span className="scard__art" aria-hidden="true"><Icon name={s.icon} size={120} /></span>
      )}
      <div className="scard__body">
        <div>
          <span className="scard__tag">{s.tagline}</span>
          <h3>{s.title}</h3>
          <p>{s.short.length > 92 ? s.short.slice(0, 90).trimEnd() + "…" : s.short}</p>
        </div>
        <span className="scard__btn" aria-hidden="true"><Icon name="arrow" size={18} /></span>
      </div>
    </Link>
  );
}

/* ---------- Dark services section (home) ---------- */
export function ServicesShowcase() {
  const pick = ["personal-care", "companionship", "homemaking", "respite-care", "senior-home-care"]
    .map((slug) => services.find((s) => s.slug === slug)!);
  return (
    <section className="dark section services" id="services">
      <div className="wrap">
        <SectionHead light eyebrow="What We Offer" title="Home Care Services *Tailored* To You" text="From personal care to companionship, our trained caregivers provide the support your loved one needs — right at home." />
        <div className="sgrid">
          {pick.map((s, k) => (
            <Reveal key={s.slug} className={`sgrid__cell sgrid__cell--${k}`} delay={(k % 3) * 90}>
              <ServiceCard s={s} tall={k === 1} />
            </Reveal>
          ))}
        </div>
        <div className="center-btn">
          <ArrowBtn href="/services" variant="outline-light">View All Services</ArrowBtn>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why choose us: emblem with orbiting cards ---------- */
export function CareMap() {
  return (
    <section className="tmap section">
      <div className="wrap">
        <SectionHead eyebrow="Why Choose Us" title="Michigan's Most *Trusted* Home Care" text="We're not just a care agency — we're your neighbors. Rooted in Southeast Michigan, we understand what families here need and we deliver it with heart." />
        <div className="tmap__stage">
          <div className="tmap__core" aria-hidden="true">
            <span className="tmap__ring tmap__ring--1" />
            <span className="tmap__ring tmap__ring--2" />
            <Image className="tmap__emblem" src={site.img.emblem} alt="" width={240} height={221} />
          </div>
          {whyChoose.map((h, k) => (
            <Reveal key={h.title} className={`tcard tcard--${k < 3 ? "l" : "r"}`} delay={k * 100} style={{ gridRow: (k % 3) + 1 }}>
              <span className="tcard__thumb"><Icon name={h.icon} size={34} /></span>
              <div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
                <Link href={h.href}>Learn More</Link>
              </div>
              <span className="tcard__line" aria-hidden="true" />
            </Reveal>
          ))}
        </div>

        <Reveal className="strengthen">
          <div className="strengthen__img">
            <Image src={site.img.reading} alt="A grandmother reading at home while her family visits" fill sizes="(max-width: 900px) 100vw, 560px" />
          </div>
          <div className="strengthen__body">
            <h3><Hl text="Where Comfort Meets *Compassionate Care*" /></h3>
            <p>&ldquo;This isn&apos;t just our tagline — it&apos;s our daily promise to every client and family we serve.&rdquo;</p>
            <p className="strengthen__by">Ready to get started? Call us today for a free care consultation.</p>
            <div className="row-btns">
              <ArrowBtn href="/request-care" variant="gold">Request Care Today</ArrowBtn>
              <ArrowBtn href={site.phoneHref} variant="outline-light" icon="phone">{site.phone}</ArrowBtn>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Inner page banner ---------- */
export function PageBanner({ title, text, crumbs, img = site.img.window, pos = "50% 35%" }: { title: string; text?: string; crumbs: { label: string; href?: string }[]; img?: string; pos?: string }) {
  return (
    <section className="pbanner">
      <div className="pbanner__img"><Image src={img} alt="" fill priority sizes="100vw" style={{ objectPosition: pos }} /></div>
      <div className="wrap pbanner__inner">
        <h1><Hl text={title} /></h1>
        {text && <p className="pbanner__text">{text}</p>}
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <Icon name="chevR" size={14} />
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ---------- Sidebar request card ---------- */
export function AsideCard() {
  return (
    <aside className="aside-card">
      <h3>Request <span className="hl">Care</span></h3>
      <p>Call or submit a care request — a Careland coordinator will reach out to discuss your needs. There&apos;s no obligation.</p>
      <ul>
        <li><Icon name="pin" size={16} />{site.serviceArea}</li>
        <li><Icon name="clock" size={16} />{site.hoursShort} · After-hours messages monitored</li>
      </ul>
      <ArrowBtn href={site.phoneHref} variant="gold" icon="phone">{site.phone}</ArrowBtn>
      <ArrowBtn href="/request-care" variant="outline-light">Request Care</ArrowBtn>
    </aside>
  );
}

/* ---------- Sidebar link list ---------- */
export function SideNav({ title, items, current }: { title: string; items: { label: string; href: string }[]; current?: string }) {
  return (
    <nav className="svc-nav" aria-label={title}>
      <h3>{title}</h3>
      {items.map((s) => (
        <Link key={s.href} href={s.href} className={s.href === current ? "is-active" : ""}>
          {s.label}<Icon name="arrow" size={16} />
        </Link>
      ))}
    </nav>
  );
}

/* ---------- Payment options strip ---------- */
export function PaymentOptions({ title = "Payment *Options*", text = "Careland accepts Michigan Medicaid Home Help, MI Choice Waiver, and Private Pay — so more families can access the care they need." }: { title?: string; text?: string }) {
  return (
    <div className="paygrid">
      <Reveal className="paygrid__head">
        <Eyebrow>How To Pay For Home Care</Eyebrow>
        <h2><Hl text={title} /></h2>
        <p className="lead-p">{text}</p>
      </Reveal>
      {programs.map((p, k) => (
        <Reveal key={p.slug} delay={k * 90}>
          <Link href={`/programs/${p.slug}`} className="paycard">
            <span className="paycard__icon"><Icon name={p.icon} size={28} /></span>
            <h3>{p.title}</h3>
            <p>{p.kicker}</p>
            <span className="paycard__more">Learn more <Icon name="arrow" size={15} /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Closing CTA band ---------- */
export function CtaBand({ title, text, primary = { label: "Request Care", href: "/request-care" } }: { title: string; text: string; primary?: { label: string; href: string } }) {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="ctaband">
          <span className="ctaband__emblem" aria-hidden="true"><Image src={site.img.emblem} alt="" width={120} height={111} /></span>
          <div>
            <h2><Hl text={title} /></h2>
            <p>{text}</p>
          </div>
          <div className="row-btns">
            <ArrowBtn href={primary.href} variant="gold">{primary.label}</ArrowBtn>
            <ArrowBtn href={site.phoneHref} variant="outline-light" icon="phone">{site.phone}</ArrowBtn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
