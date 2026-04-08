"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Simply our favorite restaurant in Las Vegas. Food options are excellent, casual feel, and friendly service.",
    name: "Rob B.",
    date: "Feb 2024",
    stars: 5,
  },
  {
    text: "Vegas' hidden local spot for quality sushi. Same fish vendor as Strip restaurants, but charges less and tastes just as good.",
    name: "Myk V.",
    date: "Aug 2023",
    stars: 5,
  },
  {
    text: "Everything we ordered came out fresh, artistically presented, and delicious!",
    name: "Jasmin H.",
    date: "Apr 2025",
    stars: 5,
  },
  {
    text: "This place was amazing — the ambiance was nice and the server was incredibly attentive.",
    name: "August A.",
    date: "Mar 2025",
    stars: 5,
  },
  {
    text: "Quality fish, excellent service. One of my go-to sushi places.",
    name: "Anna G.",
    date: "Dec 2023",
    stars: 5,
  },
  {
    text: "This was the loveliest Valentine's day! The food was just delicious and the presentation was beautiful.",
    name: "Debra S.",
    date: "Feb 2026",
    stars: 5,
  },
];

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div
      className="flex-shrink-0 w-[360px] p-6 rounded-2xl border border-[rgba(201,168,76,0.12)] flex flex-col gap-4 mx-3 group hover:border-[rgba(201,168,76,0.3)] transition-all duration-300 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
      style={{ background: "linear-gradient(135deg, #111114 0%, #13131a 100%)" }}
    >
      {/* Stars */}
      <div className="flex gap-1 items-center">
        {Array.from({ length: review.stars }).map((_, i) => (
          <span key={i} className="text-[#c9a84c] text-sm leading-none">★</span>
        ))}
        <span
          className="ml-2 text-[10px] tracking-widest uppercase text-[rgba(155,150,144,0.5)]"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Yelp
        </span>
      </div>
      {/* Quote */}
      <p
        className="text-[#f0ede8] text-base leading-relaxed flex-1 italic"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        &ldquo;{review.text}&rdquo;
      </p>
      {/* Divider */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(to right, rgba(201,168,76,0.2), transparent)",
        }}
      />
      {/* Author */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {/* Avatar initial */}
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold text-[#0a0a0b] bg-[#c9a84c]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {review.name[0]}
          </div>
          <span
            className="text-[#c9a84c] text-sm font-medium"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {review.name}
          </span>
        </div>
        <span
          className="text-[#9b9690] text-xs"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {review.date}
        </span>
      </div>
    </div>
  );
}

const maskStyle = {
  maskImage:
    "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
};

export default function Reviews() {
  const ref = useScrollReveal();
  const row1 = [...reviews, ...reviews];
  const row2 = [...reviews].reverse().concat([...reviews].reverse());

  return (
    <section
      id="press"
      ref={ref as React.RefObject<HTMLElement>}
      className="opacity-0 py-24"
      style={{ background: "var(--pier-surface)" }}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <div className="gold-divider mb-6">
          <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
        </div>
        <h2
          className="text-4xl sm:text-5xl font-bold text-[#f0ede8]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          What Our Guests Are Saying
        </h2>
        <p
          className="mt-3 text-sm text-[#9b9690]"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          1,253+ reviews · 4.4 stars on Yelp
        </p>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="overflow-hidden mb-4" style={maskStyle}>
        <div className="flex w-max marquee-track-left">
          {row1.map((review, i) => (
            <ReviewCard key={`r1-${review.name}-${i}`} review={review} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="overflow-hidden" style={maskStyle}>
        <div className="flex w-max marquee-track-right">
          {row2.map((review, i) => (
            <ReviewCard key={`r2-${review.name}-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
