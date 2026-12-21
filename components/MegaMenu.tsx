import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Hl } from "./SectionHead";
import { site, type MegaMenu as Menu } from "@/lib/site";

export default function MegaMenu({ menu, pathname, onNavigate }: { menu: Menu; pathname: string; onNavigate: () => void }) {
  const { feature: f } = menu;
  return (
    <div className="mega" role="region" aria-label={menu.heading}>
      <div className="mega__inner">
        <Link href={f.cta.href} className="mega__feature" onClick={onNavigate}>
          <Image src={f.img} alt="" fill quality={90} sizes="320px" />
          <span className="mega__feature-body">
            <span className="mega__eyebrow">{f.eyebrow}</span>
            <strong><Hl text={f.title} /></strong>
            <span className="mega__feature-text">{f.text}</span>
            <span className="mega__feature-cta">{f.cta.label} <Icon name="arrow" size={16} /></span>
          </span>
        </Link>

        <div className="mega__main">
          <p className="mega__heading">{menu.heading}</p>
          <ul className={`mega__grid mega__grid--${menu.cols}`}>
            {menu.items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className={`mega__card ${pathname === it.href ? "is-active" : ""}`} onClick={onNavigate}>
                  <span className="mega__ico"><Icon name={it.icon} size={18} /></span>
                  <span className="mega__txt">
                    <strong>{it.label} <Icon name="arrow" size={12} /></strong>
                    <span>{it.text}</span>
                    {it.tag && <em>{it.tag}</em>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mega__foot">
        <span><Icon name="clock" size={15} /> Free care consultation · {site.hoursShort}</span>
        <a href={site.phoneHref}><Icon name="phone" size={15} /> {site.phone}</a>
        <Link href="/request-care" onClick={onNavigate}>Request Care <Icon name="arrow" size={14} /></Link>
      </div>
    </div>
  );
}
