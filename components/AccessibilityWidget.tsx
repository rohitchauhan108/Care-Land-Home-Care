"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  A11Y_DEFAULTS,
  TEXT_LABELS,
  TEXT_MAX,
  TEXT_MIN,
  applyA11y,
  loadA11y,
  saveA11y,
  type A11ySettings,
  type Contrast,
} from "@/lib/a11y";

type ToggleKey = Exclude<keyof A11ySettings, "text" | "contrast">;

const svg = (d: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const icons: Record<string, ReactNode> = {
  person: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="4" r="2.2" />
      <path d="M4.2 7.6a1 1 0 0 1 1.2-.8c2.2.5 4.4.8 6.6.8s4.4-.3 6.6-.8a1 1 0 0 1 .5 2l-4.6 1.1v3.6l2 7.2a1.1 1.1 0 0 1-2.1.6L12.6 15h-1.2l-1.8 6.3a1.1 1.1 0 0 1-2.1-.6l2-7.2V9.9L4.9 8.8a1 1 0 0 1-.7-1.2z" />
    </svg>
  ),
  close: svg(<path d="M6 6l12 12M18 6 6 18" />),
  minus: svg(<path d="M5 12h14" />),
  plus: svg(<path d="M12 5v14M5 12h14" />),
  reset: svg(<><path d="M4 12a8 8 0 1 0 2.3-5.7" /><path d="M4 4v4h4" /></>),
  speak: svg(<><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></>),
  stop: svg(<rect x="6" y="6" width="12" height="12" rx="2" />),
  gray: svg(<><circle cx="12" cy="12" r="9" /><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></>),
  links: svg(<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  font: svg(<><path d="M4 19 9 5l5 14M6 14h6" /><path d="M15 19v-5.5a2.5 2.5 0 0 1 5 0V19M15 16h5" /></>),
  spacing: svg(<><path d="M3 6h18M3 12h18M3 18h18" /><path d="M7 3v0M7 21v0" /></>),
  cursor: svg(<path d="M5 3l14 7-6 2-2 6z" />),
  still: svg(<><circle cx="12" cy="12" r="9" /><path d="M10 9v6M14 9v6" /></>),
  noimg: svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 16 5-5 4 4 3-3 6 6" /><path d="M3 3l18 18" /></>),
  focus: svg(<><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><circle cx="12" cy="12" r="3" /></>),
  guide: svg(<><path d="M3 12h18" strokeWidth="3" /><path d="M3 6h18M3 18h18" opacity=".45" /></>),
};

const toggles: { key: ToggleKey; label: string; hint: string }[] = [
  { key: "links", label: "Highlight links", hint: "Make every link stand out" },
  { key: "font", label: "Readable font", hint: "Switch to a plain, easy-to-read font" },
  { key: "spacing", label: "Text spacing", hint: "More space between lines and letters" },
  { key: "gray", label: "Grayscale", hint: "Remove colours from the page" },
  { key: "cursor", label: "Big cursor", hint: "Larger mouse pointer" },
  { key: "guide", label: "Reading guide", hint: "A line that follows your mouse" },
  { key: "focus", label: "Focus outline", hint: "Strong outline for keyboard users" },
  { key: "still", label: "Stop animations", hint: "Pause motion, slideshows and video" },
  { key: "noimg", label: "Hide images", hint: "Show text only" },
];

const contrasts: { value: Contrast; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "high", label: "High" },
  { value: "dark", label: "Dark" },
];

/** Split page text into sentence-sized chunks: long utterances get cut off in some browsers. */
function toChunks(text: string) {
  return text
    .split(/\n+/)
    .flatMap((line) => line.replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? [])
    .map((c) => c.trim())
    .filter(Boolean);
}

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<A11ySettings>(A11Y_DEFAULTS);
  const [ready, setReady] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [guideY, setGuideY] = useState(-100);

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const speechRun = useRef(0);
  const pathname = usePathname();
  const uid = useId();
  const panelId = `${uid}-panel`;
  const titleId = `${uid}-title`;

  // Load saved settings (the inline script in layout already applied them before paint).
  useEffect(() => {
    setS(loadA11y());
    setCanSpeak("speechSynthesis" in window);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    applyA11y(s);
    saveA11y(s);
  }, [s, ready]);

  const update = (patch: Partial<A11ySettings>) => setS((prev) => ({ ...prev, ...patch }));

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  // Focus the panel on open; Escape and outside clicks close it.
  useEffect(() => {
    if (!open) return;
    headingRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !triggerRef.current?.contains(t)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  // Alt + A opens / closes the panel from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyA") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Reading guide follows the pointer.
  useEffect(() => {
    if (!s.guide) return;
    const move = (e: PointerEvent) => setGuideY(e.clientY);
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [s.guide]);

  // ----- Read aloud -----
  const stopSpeaking = useCallback(() => {
    speechRun.current++;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const startSpeaking = () => {
    const synth = window.speechSynthesis;
    stopSpeaking();
    const selected = window.getSelection()?.toString().trim();
    const chunks = toChunks(selected || document.getElementById("main")?.innerText || "");
    if (!chunks.length) return;

    const run = ++speechRun.current;
    const voice = synth.getVoices().find((v) => v.lang === "en-US") ?? synth.getVoices().find((v) => v.lang.startsWith("en"));
    let i = 0;
    const next = () => {
      if (run !== speechRun.current) return;
      if (i >= chunks.length) return setSpeaking(false);
      const u = new SpeechSynthesisUtterance(chunks[i++]);
      u.lang = "en-US";
      u.rate = 0.95;
      if (voice) u.voice = voice;
      u.onend = next;
      u.onerror = () => run === speechRun.current && setSpeaking(false);
      synth.speak(u);
    };
    setSpeaking(true);
    next();
  };

  // Stop reading when the visitor navigates away or the widget unmounts.
  useEffect(() => stopSpeaking, [pathname, stopSpeaking]);

  const changed = JSON.stringify(s) !== JSON.stringify(A11Y_DEFAULTS);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`a11y-trigger ${changed ? "is-active" : ""}`}
        aria-label="Accessibility options"
        aria-expanded={open}
        aria-controls={panelId}
        title="Accessibility options (Alt + A)"
        onClick={() => (open ? close() : setOpen(true))}
      >
        {icons.person}
      </button>

      <div
        ref={panelRef}
        id={panelId}
        className={`a11y-panel ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
      >
        <div className="a11y-panel__head">
          <h2 id={titleId} ref={headingRef} tabIndex={-1}>Accessibility</h2>
          <button type="button" className="a11y-panel__x" onClick={() => close()} aria-label="Close accessibility options">
            {icons.close}
          </button>
        </div>

        <div className="a11y-panel__body">
          {/* Text size */}
          <section className="a11y-group" aria-labelledby={`${uid}-size`}>
            <h3 id={`${uid}-size`}>Text size</h3>
            <div className="a11y-stepper">
              <button type="button" onClick={() => update({ text: s.text - 1 })} disabled={s.text <= TEXT_MIN} aria-label="Decrease text size">
                {icons.minus}
              </button>
              <output aria-live="polite">{TEXT_LABELS[s.text]}</output>
              <button type="button" onClick={() => update({ text: s.text + 1 })} disabled={s.text >= TEXT_MAX} aria-label="Increase text size">
                {icons.plus}
              </button>
            </div>
          </section>

          {/* Contrast */}
          <section className="a11y-group" aria-labelledby={`${uid}-contrast`}>
            <h3 id={`${uid}-contrast`}>Contrast</h3>
            <div className="a11y-seg" role="group" aria-labelledby={`${uid}-contrast`}>
              {contrasts.map((c) => (
                <button key={c.value} type="button" aria-pressed={s.contrast === c.value} onClick={() => update({ contrast: c.value })}>
                  {c.label}
                </button>
              ))}
            </div>
          </section>

          {/* Read aloud */}
          {canSpeak && (
            <section className="a11y-group" aria-labelledby={`${uid}-speak`}>
              <h3 id={`${uid}-speak`}>Read aloud</h3>
              <button type="button" className={`a11y-speak ${speaking ? "is-on" : ""}`} onClick={speaking ? stopSpeaking : startSpeaking}>
                {speaking ? icons.stop : icons.speak}
                <span>
                  <strong>{speaking ? "Stop reading" : "Read this page"}</strong>
                  <small>{speaking ? "Reading aloud…" : "Select text first to read only that part"}</small>
                </span>
              </button>
            </section>
          )}

          {/* Toggles */}
          <section className="a11y-group" aria-labelledby={`${uid}-adjust`}>
            <h3 id={`${uid}-adjust`}>Adjust the page</h3>
            <ul className="a11y-grid">
              {toggles.map((t) => (
                <li key={t.key}>
                  <button type="button" className="a11y-tile" aria-pressed={s[t.key]} title={t.hint} onClick={() => update({ [t.key]: !s[t.key] })}>
                    {icons[t.key]}
                    <span>{t.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="a11y-panel__foot">
          <button type="button" className="a11y-reset" onClick={() => { stopSpeaking(); setS(A11Y_DEFAULTS); }} disabled={!changed}>
            {icons.reset}
            Reset all settings
          </button>
          <p>Your choices are saved on this device. Shortcut: Alt + A</p>
        </div>
      </div>

      {s.guide && <div className="a11y-ruler" style={{ transform: `translateY(${guideY}px)` }} aria-hidden="true" />}
    </>
  );
}
