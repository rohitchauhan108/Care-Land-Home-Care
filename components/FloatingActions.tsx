"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { site } from "@/lib/site";

export default function FloatingActions() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const C = 2 * Math.PI * 22;

  return (
    <div className="fab">
      <Link className="fab__btn fab__btn--care" href="/request-care" aria-label="Request care">
        <Icon name="heart" size={24} />
        <span className="fab__tip">Request Care</span>
      </Link>
      <a className="fab__btn fab__btn--call" href={site.phoneHref} aria-label={`Call ${site.phone}`}>
        <Icon name="phone" size={22} />
        <span className="fab__tip">{site.phone}</span>
      </a>
      <button
        className={`fab__btn fab__btn--top ${progress > 0.08 ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg className="fab__ring" viewBox="0 0 50 50" aria-hidden="true">
          <circle cx="25" cy="25" r="22" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
        </svg>
        <Icon name="arrowUp" size={20} />
      </button>
    </div>
  );
}
