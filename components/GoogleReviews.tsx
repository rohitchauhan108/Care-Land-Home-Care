"use client";

import { useEffect } from "react";
import { Icon } from "./Icon";
import { site } from "@/lib/site";

const EMBED_ID = "25736398";
const WIDGET_JS = "https://widgets.sociablekit.com/google-reviews/widget.js";

/**
 * Live Google reviews via SociableKit. Embedded inline (not an iframe) so the
 * widget sizes to its content — no inner scrollbar, no fixed height.
 */
export default function GoogleReviews() {
  useEffect(() => {
    // widget.js scans the page once on load, so re-add it on every mount
    // (client-side navigation between pages would otherwise leave it empty).
    document.querySelectorAll(`script[src^="${WIDGET_JS}"]`).forEach((s) => s.remove());
    const s = document.createElement("script");
    s.src = WIDGET_JS;
    s.defer = true;
    document.body.appendChild(s);
    return () => s.remove();
  }, []);

  return (
    <div className="greviews">
      <div className="sk-ww-google-reviews" data-embed-id={EMBED_ID} />
      <noscript>
        <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Read our reviews on Google <Icon name="arrow" size={16} /></a>
      </noscript>
    </div>
  );
}
