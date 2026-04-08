"use client";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

const orderOptions = [
  {
    symbol: "◈",
    label: "Order Pickup",
    description: "Order directly from our online store",
    href: "https://www.pier215restauranttogo.com",
    cta: "Order Now",
    featured: true,
  },
  {
    symbol: "⟡",
    label: "DoorDash",
    description: "Fast delivery to your door",
    href: "https://www.doordash.com",
    cta: "Order on DoorDash",
    featured: false,
  },
  {
    symbol: "⬡",
    label: "Uber Eats",
    description: "Delivered fresh, fast",
    href: "https://www.ubereats.com",
    cta: "Order on Uber Eats",
    featured: false,
  },
  {
    symbol: "✦",
    label: "Grubhub",
    description: "Delivered to your neighborhood",
    href: "https://www.grubhub.com",
    cta: "Order on Grubhub",
    featured: false,
  },
];

export default function OrderOnline() {
  const sectionRef = useScrollReveal();
  const gridRef = useStaggerReveal();

  return (
    <section
      id="order"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="opacity-0 py-24 px-6"
      style={{ background: "var(--pier-bg)" }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <div className="gold-divider mb-6">
          <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
        </div>
        <h2
          className="text-4xl sm:text-5xl font-bold text-[#f0ede8] mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Dine In, Take Out, or Delivered
        </h2>
        <p
          className="text-[#9b9690] mb-14 max-w-xl mx-auto"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Enjoy Pier 215&apos;s signature Japanese-Italian fusion wherever you
          are in Las Vegas.
        </p>

        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="stagger-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {orderOptions.map((option) => (
            <a
              key={option.label}
              href={option.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`stagger-item group flex flex-col items-center gap-5 p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 ${
                option.featured
                  ? "border-[rgba(201,168,76,0.35)] bg-gradient-to-b from-[rgba(201,168,76,0.06)] to-transparent hover:border-[rgba(201,168,76,0.6)] hover:shadow-[0_0_40px_rgba(201,168,76,0.15)]"
                  : "border-[rgba(201,168,76,0.08)] hover:border-[rgba(201,168,76,0.35)] hover:shadow-[0_0_30px_rgba(201,168,76,0.08)]"
              }`}
              style={{ background: option.featured ? undefined : "#111114" }}
            >
              {/* Symbol icon */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center border border-[rgba(201,168,76,0.2)] group-hover:border-[rgba(201,168,76,0.5)] group-hover:shadow-[0_0_20px_rgba(201,168,76,0.2)] transition-all duration-300"
                style={{ background: "rgba(201,168,76,0.05)" }}
              >
                <span className="text-[#c9a84c] text-xl leading-none">
                  {option.symbol}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3
                  className="text-lg font-semibold text-[#f0ede8] group-hover:text-[#c9a84c] transition-colors duration-200"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {option.label}
                </h3>
                <p
                  className="text-xs text-[#9b9690] leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {option.description}
                </p>
              </div>
              <span
                className="text-xs text-[#c9a84c] tracking-widest uppercase group-hover:text-[#e8c97a] transition-colors duration-200 flex items-center gap-1.5"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {option.cta}
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
