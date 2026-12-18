import Link from "next/link";
import { Icon } from "./Icon";
import { services } from "@/lib/site";

const trust: { label: string; icon: string }[] = [
  { label: "Approved Medicaid Home Help Provider", icon: "shield" },
  { label: "MI Choice Waiver Accepted", icon: "check" },
  { label: "Licensed, Bonded & Insured", icon: "shield" },
  { label: "Screened & Trained Caregivers", icon: "user" },
  { label: "Days, Evenings & Weekends", icon: "calendar" },
  { label: "Serving Southeast Michigan", icon: "pin" },
  { label: "Same-Day Response", icon: "clock" },
  { label: "Care That Feels Like Family", icon: "heart" },
];

/** Renders the list twice so the CSS loop (translateX -50%) is seamless. */
function Track({ children, reverse = false, label }: { children: (copy: number) => React.ReactNode; reverse?: boolean; label: string }) {
  return (
    <div className={`marq__track ${reverse ? "marq__track--rev" : ""}`}>
      <ul className="marq__list" aria-label={label}>{children(0)}</ul>
      <ul className="marq__list" aria-hidden="true">{children(1)}</ul>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="marq" aria-label="Our services and promises">
      <div className="marq__band marq__band--gold">
        <Track label="Home care services">
          {(copy) =>
            services.map((s) => (
              <li key={`${copy}-${s.slug}`}>
                <Link href={`/services/${s.slug}`} tabIndex={copy ? -1 : undefined}>{s.title}</Link>
                <span className="marq__sep" aria-hidden="true"><Icon name="star" size={22} /></span>
              </li>
            ))
          }
        </Track>
      </div>
      <div className="marq__band marq__band--navy">
        <Track reverse label="Why families choose Careland">
          {(copy) =>
            trust.map((t) => (
              <li key={`${copy}-${t.label}`}>
                <span className="marq__ico" aria-hidden="true"><Icon name={t.icon} size={16} /></span>
                {t.label}
              </li>
            ))
          }
        </Track>
      </div>
    </section>
  );
}
