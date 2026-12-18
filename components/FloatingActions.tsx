"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { site } from "@/lib/site";

const KEY = "careland-social-dock";

const links = [
  { label: "Facebook", href: site.social.facebook, icon: "facebook" },
  { label: "Instagram", href: site.social.instagram, icon: "instagram" },
  { label: "LinkedIn", href: site.social.linkedin, icon: "linkedin" },
  { label: `Call ${site.phone}`, href: site.phoneHref, icon: "phone" },
  { label: `Email ${site.email}`, href: `mailto:${site.email}`, icon: "mail" },
];

/** Right-edge social dock that collapses into a "Social" pill. */
export default function FloatingActions() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (localStorage.getItem(KEY) === "closed") setOpen(false);
  }, []);

  const toggle = (next: boolean) => {
    setOpen(next);
    localStorage.setItem(KEY, next ? "open" : "closed");
  };

  return (
    <div className="sdock">
      <div className={`sdock__panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <button className="sdock__close" onClick={() => toggle(false)} aria-label="Hide social links" tabIndex={open ? 0 : -1}>
          <Icon name="x" size={16} strokeWidth={2.2} />
        </button>
        <ul className="sdock__list">
          {links.map((l) => (
            <li key={l.icon}>
              <a
                href={l.href}
                aria-label={l.label}
                title={l.label}
                tabIndex={open ? 0 : -1}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon name={l.icon} size={22} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <button className={`sdock__toggle ${open ? "" : "is-shown"}`} onClick={() => toggle(true)} aria-label="Show social links" aria-expanded={open} tabIndex={open ? -1 : 0}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" />
          <path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4" />
        </svg>
        Social
      </button>
    </div>
  );
}
