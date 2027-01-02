"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { bookingForm, site } from "@/data/content";

interface BookingDialogProps {
  /** Pre-selects the space when opened from a space detail page. */
  presetSpace?: string;
  onClose: () => void;
}

interface BookingDetails {
  space: string;
  shootType: string;
  pkg: string;
  duration: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  notes: string;
}

type SlotField = "date" | "time" | "name" | "phone";
type FieldErrors = Partial<Record<SlotField, string>>;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return "";
  const date = new Date(year, month - 1, day);
  return `${WEEKDAYS[date.getDay()]}, ${day} ${MONTHS[month - 1]} ${year}`;
}

function formatTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return "";
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function initialSpace(presetSpace?: string) {
  if (presetSpace && bookingForm.spaces.includes(presetSpace)) {
    return presetSpace;
  }
  return bookingForm.defaults.space;
}

function validate(details: BookingDetails, today: string): FieldErrors {
  const errors: FieldErrors = {};

  if (!details.date) {
    errors.date = "Choose a preferred date.";
  } else if (details.date < today) {
    errors.date = "Pick today or a later date.";
  }

  if (!details.time) {
    errors.time = "Choose a start time.";
  } else if (details.time < bookingForm.hours.open || details.time > bookingForm.hours.close) {
    errors.time = "The studio is open from 6 AM to 9 PM.";
  }

  if (!details.name.trim()) {
    errors.name = "Add your name.";
  }

  const digits = details.phone.replace(/\D/g, "");
  if (!details.phone.trim()) {
    errors.phone = "Add your WhatsApp number.";
  } else if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Enter a valid phone number.";
  }

  return errors;
}

function Chevron() {
  return (
    <svg className="bk-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookingDialog({ presetSpace, onClose }: BookingDialogProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [today] = useState(todayISO);
  const [details, setDetails] = useState<BookingDetails>(() => ({
    ...bookingForm.defaults,
    space: initialSpace(presetSpace),
    date: "",
    time: "",
    name: "",
    phone: "",
    notes: "",
  }));
  const [errors, setErrors] = useState<FieldErrors>({});

  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const update = <K extends keyof BookingDetails>(key: K, value: BookingDetails[K]) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
    if (key === "date" || key === "time" || key === "name" || key === "phone") {
      const field: SlotField = key;
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const liveErrors = useMemo(() => validate(details, today), [details, today]);
  const isReady = Object.keys(liveErrors).length === 0;

  const whatsappHref = useMemo(() => {
    const lines = [
      "Hi Sthalam, I'd like to check availability.",
      "",
      `Space: ${details.space}`,
      `Shoot type: ${details.shootType}`,
      `Package: ${details.pkg}`,
      `Duration: ${details.duration}`,
      `Preferred date: ${formatDate(details.date) || "Not chosen"}`,
      `Start time: ${details.time ? `${formatTime(details.time)} IST` : "Not chosen"}`,
      `Name: ${details.name.trim() || "Not shared"}`,
      `Phone: ${details.phone.trim() || "Not shared"}`,
    ];
    if (details.notes.trim()) lines.push(`Notes: ${details.notes.trim()}`);
    return `${site.whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [details]);

  const slotBits = [
    details.date ? formatDate(details.date) : "",
    details.time ? `${formatTime(details.time)} IST` : "",
  ].filter(Boolean);

  const goToStepTwo = () => {
    setErrors({});
    setStep(2);
  };

  const goToStepOne = () => {
    setErrors({});
    setStep(1);
  };

  const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const nextErrors = validate(details, today);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) return;

    event.preventDefault();
    const firstInvalid = (["date", "time", "name", "phone"] as SlotField[]).find((key) => nextErrors[key]);
    if (firstInvalid) {
      dialogRef.current?.querySelector<HTMLElement>(`#bk-${firstInvalid}`)?.focus();
    }
  };

  return (
    <div
      className="bk-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="bk-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-dialog-title"
        aria-describedby="booking-dialog-intro"
        tabIndex={-1}
      >
        <button type="button" className="bk-close" onClick={onClose} aria-label="Close availability form">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="bk-scroll" ref={scrollRef}>
          <div className="bk-top">
            <span className="bk-eyebrow">{bookingForm.eyebrow}</span>
            <h2 id="booking-dialog-title" className="bk-title">
              {bookingForm.title}
            </h2>
            <p id="booking-dialog-intro" className="bk-lead">
              {bookingForm.intro}
            </p>
          </div>

          <ol className="bk-steps" aria-label="Availability form progress">
            {bookingForm.steps.map((item, index) => {
              const stepNumber = index + 1;
              const state = stepNumber === step ? "is-active" : stepNumber < step ? "is-done" : "";
              return (
                <li key={item.id} className={`bk-step ${state}`} aria-current={stepNumber === step ? "step" : undefined}>
                  <span className="bk-step-num">{String(stepNumber).padStart(2, "0")}</span>
                  <span className="bk-step-label">{item.label}</span>
                  {stepNumber === 1 && (
                    <span className={`bk-step-track${step === 2 ? " is-filled" : ""}`} aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>

          {step === 1 ? (
            <div className="bk-body" key="step-1">
              <div className="bk-body-head">
                <span className="bk-body-count">Step 1 of 2</span>
                <h3 ref={headingRef} tabIndex={-1} className="bk-body-title">
                  Plan your session
                </h3>
              </div>

              <div className="bk-grid">
                <div className="bk-field">
                  <label className="bk-label" htmlFor="bk-space">
                    Space
                  </label>
                  <span className="bk-select">
                    <select
                      id="bk-space"
                      className="bk-control"
                      value={details.space}
                      onChange={(event) => update("space", event.target.value)}
                    >
                      {bookingForm.spaces.map((space) => (
                        <option key={space} value={space}>
                          {space}
                        </option>
                      ))}
                    </select>
                    <Chevron />
                  </span>
                </div>

                <div className="bk-field">
                  <label className="bk-label" htmlFor="bk-shoot">
                    Shoot type
                  </label>
                  <span className="bk-select">
                    <select
                      id="bk-shoot"
                      className="bk-control"
                      value={details.shootType}
                      onChange={(event) => update("shootType", event.target.value)}
                    >
                      {bookingForm.shootTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <Chevron />
                  </span>
                </div>

                <div className="bk-field">
                  <label className="bk-label" htmlFor="bk-package">
                    Package
                  </label>
                  <span className="bk-select">
                    <select
                      id="bk-package"
                      className="bk-control"
                      value={details.pkg}
                      onChange={(event) => update("pkg", event.target.value)}
                    >
                      {bookingForm.packages.map((pkg) => (
                        <option key={pkg} value={pkg}>
                          {pkg}
                        </option>
                      ))}
                    </select>
                    <Chevron />
                  </span>
                </div>

                <div className="bk-field">
                  <label className="bk-label" htmlFor="bk-duration">
                    Duration
                  </label>
                  <span className="bk-select">
                    <select
                      id="bk-duration"
                      className="bk-control"
                      value={details.duration}
                      onChange={(event) => update("duration", event.target.value)}
                    >
                      {bookingForm.durations.map((duration) => (
                        <option key={duration} value={duration}>
                          {duration}
                        </option>
                      ))}
                    </select>
                    <Chevron />
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bk-body" key="step-2">
              <div className="bk-body-head">
                <span className="bk-body-count">Step 2 of 2</span>
                <h3 ref={headingRef} tabIndex={-1} className="bk-body-title">
                  Pick a date, time &amp; share your details
                </h3>
              </div>

              <div className="bk-grid">
                <div className={`bk-field${errors.date ? " has-error" : ""}`}>
                  <label className="bk-label" htmlFor="bk-date">
                    Preferred date
                  </label>
                  <input
                    id="bk-date"
                    className="bk-control bk-control--date"
                    type="date"
                    min={today}
                    value={details.date}
                    onChange={(event) => update("date", event.target.value)}
                    aria-invalid={errors.date ? true : undefined}
                    aria-describedby={errors.date ? "bk-date-error" : undefined}
                  />
                  {errors.date && (
                    <p id="bk-date-error" className="bk-error" role="alert">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className={`bk-field${errors.time ? " has-error" : ""}`}>
                  <label className="bk-label" htmlFor="bk-time">
                    Start time (IST)
                  </label>
                  <input
                    id="bk-time"
                    className="bk-control bk-control--time"
                    type="time"
                    min={bookingForm.hours.open}
                    max={bookingForm.hours.close}
                    step={900}
                    value={details.time}
                    onChange={(event) => update("time", event.target.value)}
                    aria-invalid={errors.time ? true : undefined}
                    aria-describedby={errors.time ? "bk-time-error" : undefined}
                  />
                  {errors.time && (
                    <p id="bk-time-error" className="bk-error" role="alert">
                      {errors.time}
                    </p>
                  )}
                </div>

                <div className={`bk-field${errors.name ? " has-error" : ""}`}>
                  <label className="bk-label" htmlFor="bk-name">
                    Your name
                  </label>
                  <input
                    id="bk-name"
                    className="bk-control"
                    type="text"
                    autoComplete="name"
                    placeholder="Name for the booking"
                    value={details.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "bk-name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="bk-name-error" className="bk-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={`bk-field${errors.phone ? " has-error" : ""}`}>
                  <label className="bk-label" htmlFor="bk-phone">
                    WhatsApp number
                  </label>
                  <input
                    id="bk-phone"
                    className="bk-control"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={details.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? "bk-phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="bk-phone-error" className="bk-error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="bk-field bk-field--full">
                  <label className="bk-label" htmlFor="bk-notes">
                    Anything we should know? <span className="bk-optional">Optional</span>
                  </label>
                  <textarea
                    id="bk-notes"
                    className="bk-control bk-control--notes"
                    rows={2}
                    placeholder="Crew size, backdrop colour, camera package…"
                    value={details.notes}
                    onChange={(event) => update("notes", event.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="bk-summary">
            <div className="bk-summary__copy">
              <span className="bk-summary__label">Your session</span>
              <p className="bk-summary__title">
                {details.space} <span aria-hidden="true">·</span> {details.duration}
              </p>
              <p className="bk-summary__meta">
                {[details.shootType, details.pkg, ...slotBits].join(" · ")}
              </p>
            </div>
            <span className="bk-summary__badge">Quote confirmed on WhatsApp</span>
          </div>
        </div>

        <div className="bk-foot">
          {step === 1 ? (
            <>
              <p className="bk-foot-note">No payment now. We confirm your slot and final price on WhatsApp.</p>
              <div className="bk-actions">
                <button type="button" className="bk-btn bk-btn--primary" onClick={goToStepTwo}>
                  Continue
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="bk-foot-note" aria-live="polite">
                {isReady
                  ? "Your enquiry is ready. Continue to WhatsApp to send it."
                  : "Add a date, start time and your contact details to prepare the message."}
              </p>
              <div className="bk-actions">
                <button type="button" className="bk-btn bk-btn--ghost" onClick={goToStepOne}>
                  Back
                </button>
                <a
                  className={`bk-btn bk-btn--primary bk-btn--wa${isReady ? "" : " is-incomplete"}`}
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                >
                  <WhatsAppIcon className="bk-wa-icon" />
                  Continue on WhatsApp
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
