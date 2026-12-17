"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { faqs, site } from "@/data/content";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="st-faq" data-theme="light" aria-labelledby="faq-title">
      <div className="st-faq__inner">
        <div className="st-faq__intro">
          <p className="st-faq__eyebrow">{faqs.eyebrow}</p>
          <h2 id="faq-title" className="st-faq__title">
            {faqs.heading}
          </h2>
          <p className="st-faq__lead">{faqs.intro}</p>

          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="st-faq__cta"
          >
            <WhatsAppIcon />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

        <div className="st-faq__list">
          {faqs.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id} className={`st-faq__item${isOpen ? " is-open" : ""}`}>
                <h3 className="st-faq__heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="st-faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  >
                    <span className="st-faq__num">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="st-faq__question">{item.question}</span>
                    <span className="st-faq__icon" aria-hidden="true" />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className="st-faq__panel"
                >
                  <div className="st-faq__panelInner">
                    <p className="st-faq__answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
