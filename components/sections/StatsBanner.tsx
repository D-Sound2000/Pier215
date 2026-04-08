"use client";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 2000, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);

  return count;
}

const stats = [
  { label: "Since", value: 2016, suffix: "", prefix: "", description: "Years of excellence" },
  { label: "Yelp Rating", value: 44, suffix: "★", prefix: "", divisor: 10, description: "Out of five stars" },
  { label: "Menu Items", value: 75, suffix: "+", prefix: "", description: "Curated dishes" },
  { label: "Reviews", value: 1253, suffix: "+", prefix: "", description: "Happy guests" },
];

function StatItem({
  stat,
  active,
  delay,
}: {
  stat: (typeof stats)[0];
  active: boolean;
  delay: number;
}) {
  const raw = useCountUp(stat.value, 2200, active);
  const display =
    stat.divisor ? (raw / stat.divisor).toFixed(1) : raw.toLocaleString();

  return (
    <div
      className="stat-reveal flex flex-col items-center gap-1.5"
      style={active ? {
        animation: `slide-up-fade 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms forwards`,
        opacity: 1,
      } : {}}
    >
      <span
        className="text-4xl sm:text-5xl font-bold text-[#c9a84c]"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {stat.prefix}
        {display}
        {stat.suffix}
      </span>
      <span
        className="text-sm tracking-widest uppercase text-[#9b9690]"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {stat.label}
      </span>
      <span
        className="text-xs text-[rgba(155,150,144,0.5)] italic"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {stat.description}
      </span>
    </div>
  );
}

export default function StatsBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative py-18 px-6 overflow-hidden"
      style={{ background: "var(--pier-surface-elevated)", paddingTop: "4.5rem", paddingBottom: "4.5rem" }}
    >
      {/* Sweeping gold shimmer strip behind stats */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, rgba(201,168,76,0.08) 20%, rgba(201,168,76,0.25) 50%, rgba(201,168,76,0.08) 80%, transparent 100%)",
        }}
      />
      {/* Top + bottom gold lines */}
      <div
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent 10%, rgba(201,168,76,0.2) 50%, transparent 90%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent 10%, rgba(201,168,76,0.2) 50%, transparent 90%)" }}
      />
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 lg:divide-x lg:divide-[rgba(201,168,76,0.15)]">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} active={active} delay={i * 120} />
          ))}
        </div>
      </div>
    </div>
  );
}
