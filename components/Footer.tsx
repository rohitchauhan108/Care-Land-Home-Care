import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Logo, Socials } from "./Header";
import { CallbackForm } from "./QuickMessage";
import { featuredAreas, programs, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__band" aria-hidden="true">
        <Image src="/home/last-bg.webp" alt="" fill quality={90} sizes="100vw" />
      </div>

      <div className="footer__main">
        <div className="wrap footer__grid">
          <div className="footer__brand">
            <Logo light />
            <p>{site.blurb}</p>
            <div className="footer__pay">
              {programs.map((p) => <Link key={p.slug} href={`/programs/${p.slug}`}>{p.title}</Link>)}
            </div>
            <Socials className="footer__social" />
            <div className="footer__links">
              <div>
                <h3>Services</h3>
                {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}
              </div>
              <div>
                <h3>Areas We Serve</h3>
                {featuredAreas.map((a) => <Link key={a.city} href="/areas-we-serve">{a.city}</Link>)}
                <Link href="/areas-we-serve">All areas</Link>
              </div>
              <div>
                <h3>Company</h3>
                <Link href="/about">About Us</Link>
                <Link href="/programs">Programs</Link>
                <Link href="/get-paid-to-care">Get Paid To Care</Link>
                <Link href="/careers">Careers</Link>
                <Link href="/faq">FAQ</Link>
                <Link href="/blog">Blog</Link>
                <Link href="/contact">Contact</Link>
              </div>
            </div>
          </div>

          <div className="footer__card">
            <h2>Every Call Is Answered With Compassion And Care</h2>
            <p>Whether you have questions about our services or are ready to start care, our team is ready to help.</p>
            <CallbackForm />
            <div className="footer__contacts">
              <a href={site.phoneHref}><span><Icon name="phone" size={14} /></span>{site.phone}</a>
              <a href={`mailto:${site.email}`}><span><Icon name="mail" size={14} /></span>{site.email}</a>
            </div>
            <div className="footer__contacts footer__contacts--sm">
              <span><span><Icon name="pin" size={14} /></span>{site.serviceArea}</span>
              <span><span><Icon name="clock" size={14} /></span>{site.hoursShort} · After-hours messages monitored</span>
            </div>
            <div className="footer__bottom">
              <p>© {new Date().getFullYear()} {site.legalName}. Made with love in Michigan.</p>
              <p><Link href="/request-care">Request Care</Link> | <Link href="/faq">FAQ</Link> | <Link href="/contact">Contact</Link></p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
