"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const MIN_MS = 2300; // long enough for the logo animation to play through
const MAX_MS = 6000; // never block the page longer than this

/** Full-screen brand loader shown on the first (full) page load. */
export default function Preloader() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let done = false;
    const timers: number[] = [];

    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, (reduced ? 300 : MIN_MS) - (performance.now() - start));
      timers.push(window.setTimeout(() => setPhase("leave"), wait));
      timers.push(window.setTimeout(() => setPhase("gone"), wait + 1100));
    };

    document.documentElement.classList.add("is-loading");
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    timers.push(window.setTimeout(finish, MAX_MS));

    return () => {
      window.removeEventListener("load", finish);
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (phase !== "show") document.documentElement.classList.remove("is-loading");
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div className={`loader ${phase === "leave" ? "loader--leave" : ""}`} role="status" aria-live="polite" aria-label="Loading Careland Home Care">
      <div className="loader__curtain loader__curtain--a" />
      <div className="loader__curtain loader__curtain--b" />

      <div className="loader__stage">
        <div className="loader__mark">
          <svg className="loader__rings" viewBox="0 0 200 200" aria-hidden="true">
            <circle className="loader__ring loader__ring--outer" cx="100" cy="100" r="94" />
            <circle className="loader__ring loader__ring--inner" cx="100" cy="100" r="82" />
            <circle className="loader__dot" cx="100" cy="6" r="3.5" />
          </svg>
          <span className="loader__glow" aria-hidden="true" />
          <span className="loader__emblem" style={{ ["--logo" as string]: `url(${site.img.emblem})` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.img.emblem} alt="" width={320} height={325} />
            <span className="loader__shine" aria-hidden="true" />
          </span>
        </div>

        <p className="loader__name" aria-hidden="true">
          {"CARELAND".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.9 + i * 0.07}s` }}>{ch}</span>
          ))}
        </p>
        <p className="loader__sub" aria-hidden="true">Home Care</p>
        <p className="loader__tag" aria-hidden="true">{site.tagline}</p>

        <span className="loader__bar" aria-hidden="true"><span /></span>
      </div>
    </div>
  );
}
