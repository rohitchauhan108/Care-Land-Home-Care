"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  const [open, setOpen] = useState(0);
  return (
    <div className="tlist">
      {testimonials.map((t, k) => {
        const isOpen = open === k;
        return (
          <div key={t.name} className={`tlist__item ${isOpen ? "is-open" : ""}`}>
            <button className="tlist__head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : k)}>
              <span className="tlist__avatar" aria-hidden="true">{t.name[0]}</span>
              <span className="tlist__who">
                <strong>{t.name} <small>(Google Review · {t.when})</small></strong>
                <span className="stars" aria-label={`${t.stars} out of 5 stars`}>{[...Array(t.stars)].map((_, s) => <Icon key={s} name="star" size={15} />)}</span>
              </span>
              <span className="tlist__toggle"><Icon name={isOpen ? "minus" : "plus"} size={16} /></span>
            </button>
            <div className="tlist__body"><div><blockquote>&ldquo;{t.quote}&rdquo;</blockquote></div></div>
          </div>
        );
      })}
    </div>
  );
}
