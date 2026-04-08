"use client";
import { useState } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// ── Static data ────────────────────────────────────────────────────────────────

const TIMES = [
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
  "9:00 PM", "9:30 PM", "10:00 PM",
] as const;

type Availability = "open" | "limited" | "full";

const TIME_STATUS: Record<string, Availability> = {
  "5:00 PM":  "open",
  "5:30 PM":  "open",
  "6:00 PM":  "limited",
  "6:30 PM":  "limited",
  "7:00 PM":  "full",
  "7:30 PM":  "full",
  "8:00 PM":  "limited",
  "8:30 PM":  "open",
  "9:00 PM":  "open",
  "9:30 PM":  "open",
  "10:00 PM": "open",
};

const AVAILABILITY_COLOR: Record<Availability, string> = {
  open:    "rgba(110,200,130,0.85)",
  limited: "#c9a84c",
  full:    "rgba(255,255,255,0.18)",
};

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const DAYS = ["S","M","T","W","T","F","S"];

// ── Helpers ────────────────────────────────────────────────────────────────────

function startOfDay(d: Date) {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

function formatDate(d: Date) {
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function StepLabel({ n, label, active, done, onClick }: {
  n: number; label: string; active: boolean; done: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={done ? onClick : undefined}
      className="flex flex-col items-center gap-1.5"
      style={{ cursor: done ? "pointer" : "default", background: "none", border: "none", padding: 0 }}
    >
      <div
        style={{
          width: 28, height: 28, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: done ? "none" : active ? "1px solid #c9a84c" : "1px solid rgba(255,255,255,0.15)",
          background: done ? "#c9a84c" : "transparent",
          color: done ? "#0a0a0b" : active ? "#c9a84c" : "rgba(255,255,255,0.25)",
          fontFamily: "var(--font-inter)", fontSize: 11, fontWeight: 600,
          transition: "all 0.3s",
        }}
      >
        {done ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#0a0a0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : n}
      </div>
      <span
        className="hidden sm:block"
        style={{
          fontFamily: "var(--font-inter)", fontSize: 9,
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: active ? "#c9a84c" : done ? "rgba(201,168,76,0.55)" : "rgba(255,255,255,0.18)",
        }}
      >
        {label}
      </span>
    </button>
  );
}

function NavButton({ label, onClick, disabled, variant = "primary" }: {
  label: React.ReactNode; onClick: () => void; disabled?: boolean; variant?: "primary" | "ghost";
}) {
  const isPrimary = variant === "primary";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "13px 28px",
        background: isPrimary
          ? disabled ? "rgba(201,168,76,0.13)" : "#c9a84c"
          : "transparent",
        color: isPrimary
          ? disabled ? "rgba(201,168,76,0.35)" : "#0a0a0b"
          : "var(--pier-text-secondary)",
        border: isPrimary ? "none" : "1px solid rgba(255,255,255,0.13)",
        borderRadius: 2,
        fontFamily: "var(--font-inter)",
        fontSize: 11, fontWeight: 600,
        letterSpacing: "0.15em", textTransform: "uppercase" as const,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", gap: 8,
        boxShadow: isPrimary && !disabled ? "0 8px 24px rgba(201,168,76,0.22)" : "none",
        transition: "all 0.18s",
      }}
    >
      {label}
    </button>
  );
}

const ArrowRight = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ── Main component ─────────────────────────────────────────────────────────────

export default function Reservations() {
  const ref = useScrollReveal();

  // wizard state
  const [step, setStep] = useState(1);
  const [visible, setVisible] = useState(true);

  // form values
  const [guests, setGuests] = useState<number | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // calendar
  const today = startOfDay(new Date());
  const [calMonth, setCalMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    d.setHours(0, 0, 0, 0);
    return d;
  });

  const daysInMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(calMonth.getFullYear(), calMonth.getMonth(), 1).getDay();

  function changeStep(next: number) {
    setVisible(false);
    setTimeout(() => { setStep(next); setVisible(true); }, 220);
  }

  function prevMonth() {
    const d = new Date(calMonth);
    d.setMonth(d.getMonth() - 1);
    const minMonth = startOfDay(new Date());
    minMonth.setDate(1);
    if (d >= minMonth) setCalMonth(d);
  }

  function nextMonth() {
    const d = new Date(calMonth);
    d.setMonth(d.getMonth() + 1);
    const max = new Date();
    max.setMonth(max.getMonth() + 3);
    if (d <= max) setCalMonth(d);
  }

  const STEP_LABELS = ["Guests", "Date", "Time", "Details"];

  // ── Layout ───────────────────────────────────────────────────────────────────

  return (
    <section
      id="reservations"
      ref={ref as React.RefObject<HTMLElement>}
      className="opacity-0 relative overflow-hidden"
      style={{ background: "var(--pier-bg)" }}
    >
      {/* Ambient gold orbs */}
      <div aria-hidden className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{ background: "radial-gradient(circle at 70% 30%, rgba(201,168,76,0.055) 0%, transparent 65%)" }} />
      <div aria-hidden className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(circle at 30% 70%, rgba(201,168,76,0.035) 0%, transparent 65%)" }} />

      <div className="flex flex-col lg:flex-row" style={{ minHeight: 680 }}>

        {/* ── Left: atmospheric image panel ──────────────────────────────────── */}
        <div className="relative lg:w-[42%] min-h-[300px] lg:min-h-full overflow-hidden">
          <Image
            src="https://i0.wp.com/www.pier215restaurant.com/wp-content/uploads/2016/12/611063302-126dark.jpg?fit=960,640&ssl=1"
            alt="Pier 215 dining room"
            fill
            className="object-cover"
            style={{ objectPosition: "center 40%" }}
          />
          {/* Overlay stack */}
          <div aria-hidden className="absolute inset-0"
            style={{ background: "linear-gradient(100deg, rgba(10,10,11,0.25) 0%, rgba(10,10,11,0.9) 100%)" }} />
          <div aria-hidden className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(10,10,11,0.55) 0%, transparent 35%, transparent 65%, rgba(10,10,11,0.65) 100%)" }} />

          {/* Corner brackets */}
          {[
            { top: 32, left: 32, style: { borderTop: "1px solid rgba(201,168,76,0.38)", borderLeft: "1px solid rgba(201,168,76,0.38)" } },
            { bottom: 32, right: 32, style: { borderBottom: "1px solid rgba(201,168,76,0.38)", borderRight: "1px solid rgba(201,168,76,0.38)" } },
          ].map((pos, i) => (
            <div key={i} aria-hidden className="absolute pointer-events-none"
              style={{ width: 52, height: 52, ...pos }} />
          ))}

          {/* Ghost "215" watermark */}
          <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span style={{
              fontFamily: "var(--font-playfair)", fontSize: "clamp(120px,18vw,200px)",
              fontWeight: 700, color: "rgba(201,168,76,0.04)", lineHeight: 1,
              letterSpacing: "-0.04em",
            }}>
              215
            </span>
          </div>

          {/* Text */}
          <div className="absolute inset-0 flex flex-col items-start justify-end p-10 lg:p-14">
            <p style={{
              fontFamily: "var(--font-cormorant)", fontStyle: "italic",
              fontSize: 13, letterSpacing: "0.28em", textTransform: "uppercase",
              color: "#c9a84c", marginBottom: 12,
            }}>
              Las Vegas, Nevada
            </p>
            <h2 style={{
              fontFamily: "var(--font-playfair)", fontWeight: 700,
              fontSize: "clamp(44px,5vw,62px)", lineHeight: 1.04,
              color: "var(--pier-text-primary)", margin: "0 0 16px",
            }}>
              Your<br />
              <span style={{ color: "#c9a84c" }}>Table</span><br />
              Awaits
            </h2>
            <div style={{ width: 40, height: 1, background: "rgba(201,168,76,0.45)", marginBottom: 16 }} />
            <p style={{
              fontFamily: "var(--font-inter)", fontSize: 13, lineHeight: 1.75,
              color: "var(--pier-text-secondary)", maxWidth: 240,
            }}>
              Japanese-Italian fusion. Open nightly for dinner in the heart of the Las Vegas Valley.
            </p>
          </div>
        </div>

        {/* ── Right: reservation wizard ───────────────────────────────────────── */}
        <div className="lg:w-[58%] flex flex-col justify-center px-8 py-12 lg:px-16 lg:py-14"
          style={{ background: "var(--pier-surface)" }}>

          {/* Step indicator */}
          <div className="flex items-center mb-10" style={{ gap: 0 }}>
            {STEP_LABELS.map((label, i) => {
              const n = i + 1;
              return (
                <div key={n} className="flex items-center">
                  <StepLabel
                    n={n} label={label}
                    active={step === n} done={step > n}
                    onClick={() => changeStep(n)}
                  />
                  {i < STEP_LABELS.length - 1 && (
                    <div style={{
                      width: 36, height: 1, margin: "0 6px",
                      background: step > n ? "#c9a84c" : "rgba(255,255,255,0.09)",
                      transition: "background 0.4s",
                      position: "relative", top: -10,
                    }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Animated content area */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.22s ease, transform 0.22s ease",
            minHeight: 340,
          }}>

            {/* ── STEP 1: Guests ─────────────────────────────────────────────── */}
            {step === 1 && (
              <div>
                <EyebrowLabel>Step 1</EyebrowLabel>
                <StepHeading>How many guests?</StepHeading>
                <StepSubtext>Select 1–4 for online booking. Parties of 5+ require a call.</StepSubtext>

                <div className="flex flex-wrap gap-3 mb-8">
                  {[1, 2, 3, 4].map((n) => {
                    const selected = guests === n;
                    return (
                      <button key={n} onClick={() => setGuests(n)}
                        style={{
                          width: 72, height: 72, borderRadius: 4,
                          border: selected ? "1px solid #c9a84c" : "1px solid rgba(201,168,76,0.18)",
                          background: selected ? "rgba(201,168,76,0.11)" : "var(--pier-surface-elevated)",
                          color: selected ? "#c9a84c" : "var(--pier-text-secondary)",
                          fontFamily: "var(--font-playfair)", fontSize: 30, fontWeight: 700,
                          cursor: "pointer",
                          boxShadow: selected ? "0 0 22px rgba(201,168,76,0.14)" : "none",
                          transition: "all 0.18s",
                        }}
                      >
                        {n}
                      </button>
                    );
                  })}

                  {/* 5+ → call */}
                  <a href="tel:7025863311"
                    style={{
                      width: 72, height: 72, borderRadius: 4,
                      border: "1px solid rgba(201,168,76,0.18)",
                      background: "var(--pier-surface-elevated)",
                      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                      gap: 2, textDecoration: "none",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-inter)", fontSize: 17, color: "var(--pier-text-secondary)", fontWeight: 600 }}>5+</span>
                    <span style={{ fontFamily: "var(--font-inter)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#c9a84c" }}>Call us</span>
                  </a>
                </div>

                <NavButton
                  label={<>Select Date <ArrowRight /></>}
                  onClick={() => changeStep(2)}
                  disabled={guests === null}
                />
              </div>
            )}

            {/* ── STEP 2: Date ────────────────────────────────────────────────── */}
            {step === 2 && (
              <div>
                <EyebrowLabel>Step 2</EyebrowLabel>
                <StepHeading>Choose your date</StepHeading>
                <StepSubtext>Available up to 3 months in advance.</StepSubtext>

                {/* Mini calendar */}
                <div style={{
                  background: "var(--pier-surface-elevated)",
                  border: "1px solid rgba(201,168,76,0.11)",
                  borderRadius: 4, padding: "18px 20px",
                  maxWidth: 312, marginBottom: 20,
                }}>
                  {/* Month nav */}
                  <div className="flex items-center justify-between mb-3">
                    <button onClick={prevMonth}
                      style={{ ...calNavBtn }}>
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <span style={{ fontFamily: "var(--font-playfair)", fontSize: 14, color: "var(--pier-text-primary)", fontWeight: 600 }}>
                      {MONTHS[calMonth.getMonth()]} {calMonth.getFullYear()}
                    </span>
                    <button onClick={nextMonth}
                      style={{ ...calNavBtn }}>
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M5 2.5L8.5 6.5 5 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>

                  {/* Day of week headers */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 4 }}>
                    {DAYS.map((d, i) => (
                      <div key={i} style={{
                        textAlign: "center", fontFamily: "var(--font-inter)",
                        fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase",
                        color: "rgba(255,255,255,0.22)", padding: "4px 0",
                      }}>{d}</div>
                    ))}
                  </div>

                  {/* Day cells */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "2px 0" }}>
                    {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const dayNum = i + 1;
                      const thisDate = startOfDay(new Date(calMonth.getFullYear(), calMonth.getMonth(), dayNum));
                      const isPast = thisDate < today;
                      const isSelected = date ? thisDate.getTime() === date.getTime() : false;
                      const isToday = thisDate.getTime() === today.getTime();
                      return (
                        <button key={dayNum} onClick={() => !isPast && setDate(thisDate)} disabled={isPast}
                          style={{
                            height: 34, borderRadius: 2, border: "1px solid",
                            borderColor: isSelected ? "#c9a84c" : isToday && !isSelected ? "rgba(201,168,76,0.28)" : "transparent",
                            background: isSelected ? "#c9a84c" : "transparent",
                            color: isPast ? "rgba(255,255,255,0.1)" : isSelected ? "#0a0a0b" : isToday ? "#c9a84c" : "var(--pier-text-primary)",
                            fontFamily: "var(--font-inter)", fontSize: 13,
                            fontWeight: isSelected ? 700 : 400,
                            cursor: isPast ? "not-allowed" : "pointer",
                            transition: "all 0.14s",
                          }}
                        >
                          {dayNum}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-3">
                  <NavButton label="Back" onClick={() => changeStep(1)} variant="ghost" />
                  <NavButton
                    label={<>Select Time <ArrowRight /></>}
                    onClick={() => changeStep(3)}
                    disabled={date === null}
                  />
                </div>
              </div>
            )}

            {/* ── STEP 3: Time ────────────────────────────────────────────────── */}
            {step === 3 && (
              <div>
                <EyebrowLabel>Step 3</EyebrowLabel>
                <StepHeading>Select a time</StepHeading>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: "var(--pier-text-secondary)", marginBottom: 16 }}>
                  {date && formatDate(date)} · {guests} {guests === 1 ? "guest" : "guests"}
                </p>

                {/* Legend */}
                <div className="flex gap-5 mb-5">
                  {(["open","limited","full"] as Availability[]).map((s) => (
                    <div key={s} className="flex items-center gap-1.5">
                      <div style={{ width: 7, height: 7, borderRadius: "50%", background: AVAILABILITY_COLOR[s] }} />
                      <span style={{ fontFamily: "var(--font-inter)", fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--pier-text-secondary)" }}>
                        {s === "open" ? "Available" : s === "limited" ? "Limited" : "Full"}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Time grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, maxWidth: 330, marginBottom: 28 }}>
                  {TIMES.map((t) => {
                    const status = TIME_STATUS[t] as Availability;
                    const isFull = status === "full";
                    const isSelected = time === t;
                    return (
                      <button key={t} onClick={() => !isFull && setTime(t)} disabled={isFull}
                        style={{
                          padding: "11px 0",
                          borderRadius: 3,
                          border: isSelected ? "1px solid #c9a84c" : "1px solid rgba(201,168,76,0.13)",
                          background: isSelected ? "rgba(201,168,76,0.11)" : "var(--pier-surface-elevated)",
                          cursor: isFull ? "not-allowed" : "pointer",
                          opacity: isFull ? 0.38 : 1,
                          display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
                          boxShadow: isSelected ? "0 0 14px rgba(201,168,76,0.13)" : "none",
                          transition: "all 0.15s",
                        }}
                      >
                        <span style={{
                          fontFamily: "var(--font-inter)", fontSize: 12,
                          fontWeight: isSelected ? 600 : 400,
                          color: isSelected ? "#c9a84c" : "var(--pier-text-primary)",
                        }}>
                          {t}
                        </span>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: AVAILABILITY_COLOR[status] }} />
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-3">
                  <NavButton label="Back" onClick={() => changeStep(2)} variant="ghost" />
                  <NavButton
                    label={<>Your Details <ArrowRight /></>}
                    onClick={() => changeStep(4)}
                    disabled={time === null}
                  />
                </div>
              </div>
            )}

            {/* ── STEP 4: Details ─────────────────────────────────────────────── */}
            {step === 4 && !submitted && (
              <div>
                <EyebrowLabel>Step 4</EyebrowLabel>
                <StepHeading>Your details</StepHeading>

                {/* Summary card */}
                <div style={{
                  background: "var(--pier-surface-elevated)",
                  border: "1px solid rgba(201,168,76,0.11)",
                  borderRadius: 3, padding: "14px 18px",
                  display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 24,
                }}>
                  {[
                    { label: "Date",   value: date ? formatDate(date) : "" },
                    { label: "Time",   value: time ?? "" },
                    { label: "Guests", value: `${guests} ${guests === 1 ? "guest" : "guests"}` },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div style={{ fontFamily: "var(--font-inter)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--pier-text-secondary)", marginBottom: 3 }}>
                        {label}
                      </div>
                      <div style={{ fontFamily: "var(--font-playfair)", fontSize: 14, color: "var(--pier-text-primary)", fontWeight: 600 }}>
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 340, marginBottom: 24 }}>
                  {([
                    { id: "res-name",  label: "Full Name",     value: name,  setter: setName,  type: "text",  placeholder: "Jane Smith" },
                    { id: "res-phone", label: "Phone Number",  value: phone, setter: setPhone, type: "tel",   placeholder: "702 555 1234" },
                  ] as const).map(({ id, label, value, setter, type, placeholder }) => (
                    <div key={id} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                      <label htmlFor={id} style={{ fontFamily: "var(--font-inter)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--pier-text-secondary)" }}>
                        {label}
                      </label>
                      <input
                        id={id} type={type} value={value}
                        onChange={(e) => setter(e.target.value)}
                        placeholder={placeholder}
                        style={{
                          padding: "12px 14px", fontSize: 13, outline: "none",
                          background: "var(--pier-surface-elevated)",
                          border: "1px solid rgba(201,168,76,0.2)",
                          borderRadius: 2,
                          color: "var(--pier-text-primary)",
                          fontFamily: "var(--font-inter)",
                          transition: "border-color 0.18s",
                        }}
                        onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(201,168,76,0.55)"; }}
                        onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(201,168,76,0.2)"; }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <NavButton label="Back" onClick={() => changeStep(3)} variant="ghost" />
                  {/* Confirm links to the phone; in a real integration this POSTs to a booking API */}
                  <a
                    href="tel:7025863311"
                    onClick={() => { if (name.trim() && phone.trim()) setSubmitted(true); }}
                    style={{
                      padding: "13px 28px",
                      background: name.trim() && phone.trim() ? "#c9a84c" : "rgba(201,168,76,0.13)",
                      color: name.trim() && phone.trim() ? "#0a0a0b" : "rgba(201,168,76,0.35)",
                      border: "none", borderRadius: 2,
                      fontFamily: "var(--font-inter)", fontSize: 11, fontWeight: 600,
                      letterSpacing: "0.15em", textTransform: "uppercase",
                      textDecoration: "none",
                      display: "flex", alignItems: "center", gap: 8,
                      pointerEvents: name.trim() && phone.trim() ? "auto" : "none",
                      boxShadow: name.trim() && phone.trim() ? "0 8px 24px rgba(201,168,76,0.22)" : "none",
                      transition: "all 0.18s",
                    }}
                  >
                    Confirm Reservation <ArrowRight />
                  </a>
                </div>
              </div>
            )}

            {/* ── Confirmed ───────────────────────────────────────────────────── */}
            {submitted && (
              <div style={{ paddingTop: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%",
                  border: "1px solid #c9a84c",
                  background: "rgba(201,168,76,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 20,
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L20 7" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <EyebrowLabel>Reservation Requested</EyebrowLabel>
                <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: 34, fontWeight: 700, color: "var(--pier-text-primary)", margin: "4px 0 14px" }}>
                  See you soon,<br />{name.split(" ")[0]}.
                </h3>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, color: "var(--pier-text-secondary)", lineHeight: 1.8, maxWidth: 340, marginBottom: 20 }}>
                  We look forward to welcoming you on{" "}
                  <span style={{ color: "var(--pier-text-primary)" }}>{date && formatDate(date)}</span>{" "}
                  at <span style={{ color: "var(--pier-text-primary)" }}>{time}</span>{" "}
                  for {guests} {guests === 1 ? "guest" : "guests"}.
                </p>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: 12, color: "var(--pier-text-secondary)" }}>
                  Questions?{" "}
                  <a href="tel:7025863311" style={{ color: "#c9a84c", textDecoration: "none" }}>702.586.3311</a>
                </p>
              </div>
            )}
          </div>

          {/* Bottom phone line */}
          {!submitted && (
            <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid rgba(201,168,76,0.09)" }}>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: 12, color: "var(--pier-text-secondary)" }}>
                Prefer to call?{" "}
                <a href="tel:7025863311" style={{ color: "#c9a84c", textDecoration: "none" }}>702.586.3311</a>
                {" "}· To-go orders:{" "}
                <a href="tel:7022746177" style={{ color: "#c9a84c", textDecoration: "none" }}>702.274.6177</a>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Tiny presentational helpers ────────────────────────────────────────────────

function EyebrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant)", fontStyle: "italic",
      fontSize: 12, letterSpacing: "0.26em", textTransform: "uppercase",
      color: "#c9a84c", marginBottom: 6,
    }}>
      {children}
    </p>
  );
}

function StepHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{
      fontFamily: "var(--font-playfair)", fontWeight: 700,
      fontSize: 26, color: "var(--pier-text-primary)",
      margin: "0 0 6px",
    }}>
      {children}
    </h3>
  );
}

function StepSubtext({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-inter)", fontSize: 13,
      color: "var(--pier-text-secondary)", marginBottom: 24, lineHeight: 1.6,
    }}>
      {children}
    </p>
  );
}

const calNavBtn: React.CSSProperties = {
  width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center",
  background: "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 2,
  color: "var(--pier-text-secondary)", cursor: "pointer",
};
