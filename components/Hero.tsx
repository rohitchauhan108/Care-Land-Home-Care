"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowBtn, Hl } from "./SectionHead";
import { Icon } from "./Icon";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

const slides = [
  {
    kicker: "Non-Medical Home Care",
    title: "Non-Medical Home Care *Close to Home.*",
    text: "Compassionate, professional home care services for seniors and individuals throughout Southeast Michigan. Medicaid accepted.",
    cta: { label: "Request Care Today", href: "/request-care" },
  },
  {
    kicker: "Why Choose Us",
    title: "Michigan's Most *Trusted* Home Care",
    text: "We're not just a care agency — we're your neighbors. Rooted in Southeast Michigan, we understand what families here need and we deliver it with heart.",
    cta: { label: "About Careland", href: "/about" },
  },
  {
    kicker: "Michigan Home Help Program",
    title: "Get Paid To *Care* For A *Loved One*",
    text: "Already caring for a family member? Michigan's Home Help Program may allow eligible caregivers to receive payment — Careland can guide you through the process.",
    cta: { label: "See If You May Qualify", href: "/get-paid-to-care" },
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  // OS "reduce motion" or the accessibility panel's "Stop animations".
  const still = useReducedMotion();

  // Keep the still poster instead of playing the clip when motion is off.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (still) { v.pause(); return; }
    v.muted = true;
    v.play().catch(() => {});
  }, [still]);

  useEffect(() => {
    if (paused || still) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [paused, still]);

  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero__media" aria-hidden="true">
        <Image src={site.img.visit} alt="" fill priority sizes="100vw" className="hero__photo" />
        <video ref={videoRef} className="hero__video" src={site.img.video} poster={site.img.visit} autoPlay muted loop playsInline preload="auto" />
      </div>

      {slides.map((s, n) => (
        <div key={s.kicker} className={`hero__slide ${n === i ? "is-active" : ""}`} aria-hidden={n !== i}>
          <div className="wrap hero__content">
            <p className="eyebrow eyebrow--light hero__kicker">{s.kicker}</p>
            {n === 0 ? (
              <h1 className="hero__title"><Hl text={s.title} /></h1>
            ) : (
              <p className="hero__title"><Hl text={s.title} /></p>
            )}
            <p className="hero__text">{s.text}</p>
            <div className="hero__cta">
              <ArrowBtn href={s.cta.href} variant="gold">{s.cta.label}</ArrowBtn>
              <ArrowBtn href={site.phoneHref} variant="outline-light" icon="phone">{site.phone}</ArrowBtn>
            </div>
          </div>
        </div>
      ))}

      <div className="hero__accept wrap">
        <span>We accept:</span>
        <span><Icon name="check" size={15} />Medicaid Home Help</span>
        <span><Icon name="check" size={15} />MI Coordinated Health</span>
        <span><Icon name="check" size={15} />Private Pay</span>
      </div>

      <div className="hero__dots" role="tablist" aria-label="Hero slides">
        {slides.map((s, n) => (
          <button key={s.kicker} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}: ${s.kicker}`} className={n === i ? "is-active" : ""} onClick={() => setI(n)} />
        ))}
      </div>
    </section>
  );
}
