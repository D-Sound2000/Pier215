"use client";
import Image from "next/image";
import { useRef } from "react";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

const ambianceImages = [
  {
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/o_1b4rqu7go1p1ts4a1nl08kk1rrs2l.jpg?ssl=1",
    alt: "Pier 215 Sushi Bar",
    label: "The Sushi Bar",
  },
  {
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/o_1b4rqubro7cj1kj26vd1ovi1n352r.jpg?ssl=1",
    alt: "Modern warm ambiance",
    label: "Warm Ambiance",
  },
  {
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/o_1b4rquu8510k21vecl121es416j73d.jpg?ssl=1",
    alt: "Inside the restaurant",
    label: "Dining Room",
  },
];

function ParallaxCard({ img }: { img: (typeof ambianceImages)[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 12;
    const y = ((e.clientY - top) / height - 0.5) * -12;
    el.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer"
      style={{
        transition: "transform 0.15s ease-out",
        transformStyle: "preserve-3d",
      }}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(10,10,11,0.5)]" />
      <div className="absolute inset-0 bg-[rgba(10,10,11,0.15)] group-hover:bg-[rgba(10,10,11,0)] transition-colors duration-400" />
      {/* Gold border reveal */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[rgba(201,168,76,0.3)] transition-all duration-300" />
      {/* Label */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <span
          className="text-sm text-[#c9a84c] italic"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {img.label}
        </span>
      </div>
    </div>
  );
}

export default function Ambiance() {
  const sectionRef = useScrollReveal();
  const gridRef = useStaggerReveal();

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="opacity-0 py-20 px-6"
      style={{ background: "var(--pier-surface)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="gold-divider mb-6">
            <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#f0ede8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            An Experience Beyond the Plate
          </h2>
          <p
            className="mt-3 text-sm text-[#9b9690] max-w-md mx-auto"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Intimate, warm, and unmistakably Las Vegas — every corner of Pier
            215 is designed to delight.
          </p>
        </div>

        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="stagger-reveal grid grid-cols-1 sm:grid-cols-3 gap-5"
          style={{ perspective: "1200px" }}
        >
          {ambianceImages.map((img) => (
            <div key={img.alt} className="stagger-item">
              <ParallaxCard img={img} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
