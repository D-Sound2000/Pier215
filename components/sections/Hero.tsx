"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [phase, setPhase] = useState(0);

  // Staggered entrance: increment phase every N ms after mount
  useEffect(() => {
    const delays = [120, 420, 680, 900, 1100, 1340, 1560];
    const timers = delays.map((d, i) =>
      setTimeout(() => setPhase(i + 1), d)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const visible = (step: number) =>
    phase >= step
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-5";

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* ── Full-bleed background ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://i0.wp.com/www.pier215restaurant.com/wp-content/uploads/2016/12/611063302-228dark.jpg?fit=1200,800&ssl=1"
          alt="Pier 215 ambiance"
          fill
          className="object-cover"
          style={{ opacity: 0.28 }}
          priority
        />
        {/* Radial dark vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(10,10,11,0.45) 0%, rgba(10,10,11,0.85) 60%, rgba(10,10,11,0.97) 100%)",
          }}
        />
      </div>

      {/* ── Ambient gold orbs ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Left orb */}
        <div
          className="hero-orb-1 absolute w-[500px] h-[500px] rounded-full"
          style={{
            top: "10%",
            left: "-10%",
            background: "radial-gradient(circle, rgba(201,168,76,0.18) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Right orb */}
        <div
          className="hero-orb-2 absolute w-[600px] h-[600px] rounded-full"
          style={{
            bottom: "0%",
            right: "-15%",
            background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Center accent orb */}
        <div
          className="hero-orb-3 absolute w-[400px] h-[300px] rounded-full"
          style={{
            top: "30%",
            left: "35%",
            background: "radial-gradient(circle, rgba(232,201,122,0.07) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      {/* ── Main content — centered column ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col items-center text-center pt-28 pb-16">

        {/* 1 — Eyebrow label */}
        <p
          className={`transition-all duration-700 ease-out ${visible(1)}
            text-xs tracking-[0.45em] uppercase text-[#c9a84c] mb-10`}
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Las Vegas · Japanese-Italian Fusion · Est. 2016
        </p>

        {/* 2 — "Japanese Artistry" */}
        <h1
          className={`transition-all duration-700 ease-out ${visible(2)}`}
          style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic" }}
        >
          <span className="gold-shimmer-text block text-[clamp(3rem,8vw,6.5rem)] font-light leading-none tracking-wide">
            Japanese Artistry
          </span>
        </h1>

        {/* 3 — Gold divider */}
        <div
          className={`transition-all duration-700 ease-out ${visible(3)}
            flex items-center gap-4 my-6 w-full max-w-xs`}
        >
          <span
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(201,168,76,0.55))",
            }}
          />
          <span className="text-[#c9a84c] text-base opacity-70">✦</span>
          <span
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to left, transparent, rgba(201,168,76,0.55))",
            }}
          />
        </div>

        {/* 4 — "Meets Italian Soul" */}
        <h2
          className={`transition-all duration-700 ease-out ${visible(4)}`}
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          <span className="block text-[clamp(2.8rem,7.5vw,6rem)] font-bold leading-none tracking-tight text-[#f0ede8]">
            Meets Italian Soul
          </span>
        </h2>

        {/* 5 — Subtext */}
        <p
          className={`transition-all duration-700 ease-out ${visible(5)}
            mt-8 text-base sm:text-lg text-[#9b9690] max-w-lg leading-relaxed`}
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Las Vegas&apos; finest seafood destination — where the precision of
          Japanese cuisine meets the warmth of Italian tradition.
        </p>

        {/* 6 — CTAs */}
        <div
          className={`transition-all duration-700 ease-out ${visible(6)}
            mt-10 flex flex-wrap justify-center gap-4`}
        >
          <a
            href="#reservations"
            className="inline-flex items-center px-8 py-3.5 bg-[#c9a84c] text-[#0a0a0b] text-sm font-semibold tracking-widest uppercase rounded-sm hover:bg-[#e8c97a] transition-all duration-200 hover:shadow-[0_0_32px_rgba(201,168,76,0.45)]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="inline-flex items-center px-8 py-3.5 border border-[#c9a84c] text-[#c9a84c] text-sm font-semibold tracking-widest uppercase rounded-sm hover:bg-[rgba(201,168,76,0.08)] transition-all duration-200"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            View Menu
          </a>
        </div>

        {/* 7 — Yelp badge */}
        <div
          className={`transition-all duration-700 ease-out ${visible(7)}
            mt-6 flex items-center gap-2`}
        >
          <span className="text-[#c9a84c] text-sm leading-none">★★★★★</span>
          <span
            className="text-sm text-[#9b9690]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <span className="text-[#f0ede8] font-semibold">4.4</span>
            &nbsp;· 1,253+ reviews on Yelp
          </span>
        </div>
      </div>

      {/* ── Floating dish cards ── */}
      {/* Desktop: flanking the text column */}
      {/* Outer div handles vertical centering; inner handles the animated opacity+translate */}
      <div className="hidden lg:block absolute left-8 xl:left-16 top-1/2 -translate-y-1/2 z-10">
        <div
          className="transition-all duration-1000 ease-out"
          style={{
            opacity: phase >= 6 ? 1 : 0,
            transform: phase >= 6 ? "translateX(0)" : "translateX(-2rem)",
            transitionDelay: "200ms",
          }}
        >
          <div
            className="float-card relative w-52 xl:w-60 h-72 xl:h-80 rounded-2xl overflow-hidden border border-[rgba(201,168,76,0.25)] shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(201,168,76,0.1)] hover:border-[rgba(201,168,76,0.55)] hover:shadow-[0_20px_80px_rgba(0,0,0,0.7),0_0_32px_rgba(201,168,76,0.2)] transition-all duration-400 cursor-pointer"
            style={{ "--card-rot": "-4deg" } as React.CSSProperties}
          >
            <Image
              src="https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-66.jpg?ssl=1"
              alt="Angry Lobster Roll"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,11,0.8)] via-[rgba(10,10,11,0.1)] to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p
                className="text-sm text-[#c9a84c] italic leading-snug"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Angry Lobster Roll
              </p>
              <span className="block mt-1 text-[10px] tracking-[0.2em] uppercase text-[rgba(240,237,232,0.45)]" style={{ fontFamily: "var(--font-inter)" }}>
                Signature
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 z-10">
        <div
          className="transition-all duration-1000 ease-out"
          style={{
            opacity: phase >= 6 ? 1 : 0,
            transform: phase >= 6 ? "translateX(0)" : "translateX(2rem)",
            transitionDelay: "380ms",
          }}
        >
          <div
            className="float-card-delayed relative w-52 xl:w-60 h-72 xl:h-80 rounded-2xl overflow-hidden border border-[rgba(201,168,76,0.2)] shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(201,168,76,0.08)] hover:border-[rgba(201,168,76,0.55)] hover:shadow-[0_20px_80px_rgba(0,0,0,0.7),0_0_32px_rgba(201,168,76,0.2)] transition-all duration-400 cursor-pointer"
            style={{ "--card-rot": "4deg" } as React.CSSProperties}
          >
            <Image
              src="https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-136.jpg?ssl=1"
              alt="Crispy Rice with Spicy Tuna"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,11,0.8)] via-[rgba(10,10,11,0.1)] to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p
                className="text-sm text-[#c9a84c] italic leading-snug"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Crispy Rice with Spicy Tuna
              </p>
              <span className="block mt-1 text-[10px] tracking-[0.2em] uppercase text-[rgba(240,237,232,0.45)]" style={{ fontFamily: "var(--font-inter)" }}>
                Signature
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: two small cards below CTAs */}
      <div
        className={`lg:hidden relative z-10 flex gap-4 justify-center px-6 pb-10
          transition-all duration-700 ease-out
          ${phase >= 7 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {[
          {
            src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-66.jpg?ssl=1",
            alt: "Angry Lobster Roll",
            rot: "-2deg",
          },
          {
            src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-136.jpg?ssl=1",
            alt: "Crispy Rice with Spicy Tuna",
            rot: "2deg",
          },
        ].map((card) => (
          <div
            key={card.alt}
            className="relative w-36 h-48 sm:w-44 sm:h-56 rounded-xl overflow-hidden border border-[rgba(201,168,76,0.25)] shadow-xl flex-shrink-0"
            style={{ transform: `rotate(${card.rot})` }}
          >
            <Image src={card.src} alt={card.alt} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,11,0.7)] to-transparent" />
          </div>
        ))}
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10
          transition-all duration-700 ease-out
          ${phase >= 7 ? "opacity-100" : "opacity-0"}`}
      >
        <div className="flex flex-col items-center gap-3">
          <span
            className="text-[9px] tracking-[0.45em] uppercase text-[rgba(155,150,144,0.7)]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Explore
          </span>
          {/* Animated mouse icon */}
          <div
            className="w-5 h-8 rounded-full border border-[rgba(201,168,76,0.4)] flex justify-center pt-1.5"
          >
            <div
              className="w-0.5 h-2 rounded-full bg-[#c9a84c]"
              style={{
                animation: "float-gentle 1.6s ease-in-out infinite",
                "--card-rot": "0deg",
              } as React.CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* ── Bottom page fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0b] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
