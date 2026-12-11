"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import type { IconName } from "@/lib/site";

type Card = { title: string; text: string; icon: IconName };
type Set = { label: string; center: string; items: Card[] };

/** Four dark cards around a round centre badge. Pass two sets to get the theme's toggle switch. */
export default function WhatWeDo({ sets }: { sets: Set[] }) {
  const [idx, setIdx] = useState(0);
  const cur = sets[idx];
  const two = sets.length > 1;

  return (
    <div className="wwd">
      {two && (
        <div className="wwd__toggle">
          <button className={idx === 0 ? "is-on" : ""} onClick={() => setIdx(0)}>{sets[0].label}</button>
          <button className="wwd__switch" role="switch" aria-checked={idx === 1} aria-label={`Show: ${sets[1].label}`} onClick={() => setIdx((v) => (v ? 0 : 1))}>
            <span />
          </button>
          <button className={idx === 1 ? "is-on" : ""} onClick={() => setIdx(1)}>{sets[1].label}</button>
        </div>
      )}

      <div className="wwd__grid" key={idx}>
        {cur.items.map((it, k) => (
          <article key={it.title} className={`wwd__card wwd__card--${k}`}>
            <div className="wwd__inner" style={{ animationDelay: `${k * 90}ms` }}>
              <span className="wwd__icon"><Icon name={it.icon} size={40} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          </article>
        ))}
        <div className="wwd__center"><span>{cur.center}</span></div>
      </div>
    </div>
  );
}
