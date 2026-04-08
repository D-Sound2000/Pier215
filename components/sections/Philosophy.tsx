"use client";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

const pillars = [
  {
    symbol: "✦",
    stat: "Est. 2016",
    label: "Las Vegas Institution",
    detail: "Born from a love of craft and community",
  },
  {
    symbol: "★",
    stat: "4.4 Yelp",
    label: "Guest Rating",
    detail: "Over 1,253 verified reviews",
  },
  {
    symbol: "⬡",
    stat: "Fusion",
    label: "Japanese-Italian Cuisine",
    detail: "Precision meets warmth, on every plate",
  },
];

export default function Philosophy() {
  const sectionRef = useScrollReveal();
  const gridRef = useStaggerReveal();

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="opacity-0 py-20 px-6 relative overflow-hidden"
      style={{ background: "var(--pier-surface)" }}
    >
      {/* Subtle background shimmer strip */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, rgba(201,168,76,0.15) 30%, rgba(201,168,76,0.3) 50%, rgba(201,168,76,0.15) 70%, transparent 100%)",
        }}
      />

      <div className="max-w-5xl mx-auto text-center">
        {/* Gold divider */}
        <div className="gold-divider mb-12">
          <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
        </div>

        {/* Three columns — staggered */}
        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="stagger-reveal grid grid-cols-1 sm:grid-cols-3 gap-10 mb-16"
        >
          {pillars.map((item) => (
            <div
              key={item.label}
              className="stagger-item flex flex-col items-center gap-3 group"
            >
              {/* Icon ring */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center border border-[rgba(201,168,76,0.2)] group-hover:border-[rgba(201,168,76,0.5)] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(201,168,76,0.15)]"
                style={{ background: "rgba(201,168,76,0.05)" }}
              >
                <span className="text-[#c9a84c] text-xl leading-none">
                  {item.symbol}
                </span>
              </div>
              <span
                className="text-2xl font-bold text-[#c9a84c]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {item.stat}
              </span>
              <div className="flex flex-col gap-1">
                <span
                  className="text-sm tracking-widest uppercase text-[#9b9690]"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {item.label}
                </span>
                <span
                  className="text-xs text-[rgba(155,150,144,0.6)] italic"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {item.detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Brand statement — with wider gold lines */}
        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute -left-4 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(201,168,76,0.4), transparent)",
            }}
          />
          <div
            className="absolute -right-4 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(201,168,76,0.4), transparent)",
            }}
          />
          <blockquote
            className="text-2xl sm:text-3xl text-[#f0ede8] leading-relaxed px-6"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
            }}
          >
            &ldquo;Where the ocean&apos;s finest ingredients meet the discipline
            of Japanese craft and the soul of Italian cooking.&rdquo;
          </blockquote>
        </div>

        {/* Bottom gold divider */}
        <div className="gold-divider mt-12">
          <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
        </div>
      </div>
    </section>
  );
}
