import Link from "next/link";
import { site } from "@/data/content";

const reasons = [
  {
    number: "01",
    title: "Everything under one roof",
    text: "Move from a blacked-out cyclorama to a three-camera podcast set and a private vanity suite without loading a single case.",
  },
  {
    number: "02",
    title: "Professional kit included",
    text: "Amaran RGB lights, Godox strobes, Sony A7M3 cameras, Rode PodMics, and studio softboxes are ready on the floor when you are.",
  },
  {
    number: "03",
    title: "Built for uninterrupted shoots",
    text: "Acoustic isolation, 30-minute generator backup, and 6 AM to 9 PM prior-booking slots keep your production on schedule.",
  },
];

export function WhySthalam() {
  return (
    <section id="about" className="why" aria-labelledby="why-title">
      <div className="why__inner">
        <div className="why__intro">
          <p className="eyebrow">Why Sthalam</p>
          <h2 id="why-title">Built for the way you create.</h2>
          <p className="why__lead">
            A dedicated shooting floor, podcast studio, and prep suite in {site.location} — designed so your crew
            arrives, lights up, and gets straight to the work.
          </p>
          <Link className="pill why__link" href="#story">
            Explore our spaces <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ol className="why__list">
          {reasons.map((reason) => (
            <li key={reason.number} className="why__item">
              <span className="why__number">{reason.number}</span>
              <div className="why__copy">
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
