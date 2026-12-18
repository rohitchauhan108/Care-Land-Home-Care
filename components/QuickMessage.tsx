"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { mailLink, openPositions, programs, services, site } from "@/lib/site";

const send = (subject: string, body: string) => { window.location.href = mailLink(subject, body); };

/** One-line pill form from the footer: phone in, email out. */
export function CallbackForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    send("Please call me back", `Hi Careland, please call me back on ${d.get("phone")} about home care.`);
  }
  return (
    <form className="pillform" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="cb-phone">Your phone number</label>
      <input id="cb-phone" name="phone" type="tel" required placeholder="Your Phone Number" pattern="[0-9+()\s.-]{10,}" autoComplete="tel" />
      <button type="submit"><span>Call Me Back</span><span className="abtn__knob"><Icon name="arrow" size={16} /></span></button>
    </form>
  );
}

/** "Send Us a Message" form on the contact page. */
export default function QuickMessage() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    send(`Message from ${d.get("name")}`,
      `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone") || "—"}\n\n${d.get("message")}`);
  }
  return (
    <form className="mform" onSubmit={onSubmit}>
      <div className="mform__row">
        <label><span>Full Name *</span><input name="name" required autoComplete="name" /></label>
        <label><span>Email Address *</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label><span>Phone Number</span><input name="phone" type="tel" autoComplete="tel" /></label>
      <label><span>How Can We Help? *</span><textarea name="message" required rows={4} /></label>
      <button type="submit" className="appt__submit"><span>Send Message</span><span className="abtn__knob"><Icon name="mail" size={18} /></span></button>
      <p className="mform__note">Your message opens in your email app, addressed to {site.email}.</p>
    </form>
  );
}

const relations = ["Parent", "Spouse / Partner", "Grandparent", "Other family member", "Myself", "Friend / Neighbor", "Professional referral"];
const frequency = ["A few hours a week", "Several days a week", "Daily", "Overnight", "Weekends", "Not sure yet"];

/** Full care request form (the /request-care page). */
export function RequestCareForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    send(`Care request — ${d.get("client")}`, [
      "YOUR CONTACT INFORMATION",
      `Name: ${d.get("name")}`, `Email: ${d.get("email")}`, `Phone: ${d.get("phone") || "—"}`, `Relationship to client: ${d.get("relation")}`,
      "", "ABOUT THE PERSON NEEDING CARE",
      `Client's name: ${d.get("client")}`, `Type of care: ${d.get("service")}`, `How often: ${d.get("frequency")}`, `Payment: ${d.get("payment")}`,
      "", `Additional details: ${d.get("details") || "—"}`,
    ].join("\n"));
    setSent(true);
  }
  return (
    <form className="mform rform" onSubmit={onSubmit}>
      <fieldset>
        <legend>Your contact information</legend>
        <div className="mform__row">
          <label><span>Your full name *</span><input name="name" required autoComplete="name" /></label>
          <label><span>Email address *</span><input name="email" type="email" required autoComplete="email" /></label>
        </div>
        <div className="mform__row">
          <label><span>Phone number</span><input name="phone" type="tel" autoComplete="tel" /></label>
          <label><span>Your relationship to the client *</span>
            <select name="relation" required defaultValue=""><option value="" disabled>Select relationship</option>{relations.map((r) => <option key={r}>{r}</option>)}</select>
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>About the person needing care</legend>
        <label><span>Client&apos;s full name *</span><input name="client" required /></label>
        <div className="mform__row">
          <label><span>Type of care needed *</span>
            <select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Not sure yet</option></select>
          </label>
          <label><span>How often is care needed? *</span>
            <select name="frequency" required defaultValue=""><option value="" disabled>Select frequency</option>{frequency.map((f) => <option key={f}>{f}</option>)}</select>
          </label>
        </div>
        <div className="rform__pay" role="radiogroup" aria-label="How do you plan to pay for care?">
          <span>How do you plan to pay for care?</span>
          <div>
            {[...programs.map((p) => p.title), "Not Sure / Need Help"].map((p, k) => (
              <label key={p} className="chip"><input type="radio" name="payment" value={p} defaultChecked={k === 3} /><span>{p}</span></label>
            ))}
          </div>
          <small>Not sure? Select &ldquo;Not Sure / Need Help&rdquo; and we&apos;ll walk you through your options.</small>
        </div>
        <label><span>Additional details or questions</span><textarea name="details" rows={4} /></label>
      </fieldset>
      <button type="submit" className="appt__submit"><span>Submit Care Request</span><span className="abtn__knob"><Icon name="arrow" size={18} /></span></button>
      <p className="mform__note" role="status">
        {sent
          ? "Your email app opened with your request — press send and a care coordinator will be in touch."
          : `By submitting this form, your request opens in your email app addressed to ${site.email}.`}
      </p>
    </form>
  );
}

const availability = ["Full-time", "Part-time", "Weekends", "Flexible / Open"];
const experience = ["No experience yet", "Less than 1 year", "1–3 years", "3–5 years", "5+ years"];

/** Job application form (the /careers page). */
export function CareerForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    send(`Job application — ${d.get("position")} — ${d.get("name")}`, [
      `Name: ${d.get("name")}`, `Email: ${d.get("email")}`, `Phone: ${d.get("phone")}`,
      `Position: ${d.get("position")}`, `Availability: ${d.get("availability")}`, `Caregiving experience: ${d.get("experience") || "—"}`,
      "", `About me: ${d.get("about") || "—"}`,
    ].join("\n"));
    setSent(true);
  }
  return (
    <form className="mform" onSubmit={onSubmit}>
      <label><span>Full name *</span><input name="name" required autoComplete="name" /></label>
      <div className="mform__row">
        <label><span>Email address *</span><input name="email" type="email" required autoComplete="email" /></label>
        <label><span>Phone number *</span><input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <div className="mform__row">
        <label><span>Position applying for *</span>
          <select name="position" required defaultValue=""><option value="" disabled>Select a role</option>{openPositions.map((p) => <option key={p.title}>{p.title}</option>)}<option>Not sure yet</option></select>
        </label>
        <label><span>Availability *</span>
          <select name="availability" required defaultValue=""><option value="" disabled>Select availability</option>{availability.map((a) => <option key={a}>{a}</option>)}</select>
        </label>
      </div>
      <label><span>Years of caregiving experience</span>
        <select name="experience" defaultValue=""><option value="">Select experience</option>{experience.map((x) => <option key={x}>{x}</option>)}</select>
      </label>
      <label><span>Tell us about yourself</span><textarea name="about" rows={4} /></label>
      <button type="submit" className="appt__submit"><span>Submit Application</span><span className="abtn__knob"><Icon name="arrow" size={18} /></span></button>
      <p className="mform__note" role="status">
        {sent
          ? "Your email app opened with your application — press send and our team will reach out shortly."
          : "We review every application and reach out shortly."}
      </p>
    </form>
  );
}
