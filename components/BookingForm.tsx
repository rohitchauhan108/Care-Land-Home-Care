"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { Eyebrow } from "./SectionHead";
import { mailLink, programs, services, site } from "@/lib/site";

const relations = ["Parent", "Spouse / Partner", "Grandparent", "Other family member", "Myself", "A client (professional)"];

/** Conversational "Hi, my name is…" request form, as in the theme. Opens a pre-filled email. */
export default function BookingForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body =
      `Hi Careland, my name is ${d.get("name")} and I'm looking for ${d.get("service")} for my ${String(d.get("relation")).toLowerCase()}.\n` +
      `You can reach me at ${d.get("phone")}.\n` +
      `We plan to pay with: ${d.get("payment")}.`;
    window.location.href = mailLink(`Care request from ${d.get("name")}`, body);
    setSent(true);
  }

  return (
    <div className="appt">
      <div className="appt__card">
        <div className="appt__aside">
          <Eyebrow light>Get Started Today</Eyebrow>
          <h2>Request <span className="hl">Home Care</span></h2>
          <div className="appt__clients">
            <Image src={site.img.emblem} alt="" width={48} height={48} />
            <span>Free care consultation<br />No obligation</span>
          </div>
        </div>

        <form className="appt__form" onSubmit={onSubmit}>
          <div className="appt__flow">
            <span className="appt__say">Hi, My Name Is</span>
            <label className="appt__field"><span className="sr-only">Your name</span>
              <input name="name" required placeholder="Your Name *" autoComplete="name" />
            </label>
            <span className="appt__say">And I&apos;m Looking For</span>
            <label className="appt__field appt__field--select"><span className="sr-only">Type of care</span>
              <select name="service" required defaultValue="">
                <option value="" disabled>Type of Care *</option>
                {services.map((s) => <option key={s.slug} value={s.title.toLowerCase()}>{s.title}</option>)}
                <option value="help choosing the right care">Not sure yet</option>
              </select>
              <Icon name="chevD" size={16} />
            </label>
            <span className="appt__say">For My</span>
            <label className="appt__field appt__field--select"><span className="sr-only">Relationship to the person needing care</span>
              <select name="relation" required defaultValue="">
                <option value="" disabled>Relationship *</option>
                {relations.map((r) => <option key={r}>{r}</option>)}
              </select>
              <Icon name="chevD" size={16} />
            </label>
            <span className="appt__say">Reach Me At</span>
            <label className="appt__field"><span className="sr-only">Phone number</span>
              <input name="phone" required type="tel" inputMode="tel" placeholder="Phone Number *" autoComplete="tel" pattern="[0-9+()\s.-]{10,}" />
            </label>
            <span className="appt__say">We Plan To Pay With</span>
            <label className="appt__field appt__field--select"><span className="sr-only">Payment option</span>
              <select name="payment" defaultValue="Not Sure / Need Help">
                {programs.map((p) => <option key={p.slug}>{p.title}</option>)}
                <option>Not Sure / Need Help</option>
              </select>
              <Icon name="chevD" size={16} />
            </label>
          </div>
          <button type="submit" className="appt__submit">
            <span>Request Care Today</span>
            <span className="abtn__knob"><Icon name="arrow" size={18} /></span>
          </button>
          <p className="appt__note" role="status">
            {sent
              ? "Your email app opened with your request — press send and a care coordinator will call you within one business day."
              : <>Your request opens in your email app. Prefer to talk now? Call <a href={site.phoneHref}>{site.phone}</a>.</>}
          </p>
        </form>
      </div>
    </div>
  );
}
