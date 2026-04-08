"use client";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const row1 = [
  { name: "Rainbow Roll", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-151.jpg?ssl=1" },
  { name: "Baked Lobster Tail & Tenderloin", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-214.jpg?ssl=1" },
  { name: "Shrimp & Scallop Tobanyaki", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-194.jpg?ssl=1" },
  { name: "Miso Glazed Salmon Steak", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-165.jpg?ssl=1" },
  { name: "Beef Tataki Roll", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-184.jpg?ssl=1" },
  { name: "Wagyu Prime Rib Eye", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-132.jpg?ssl=1" },
];

const row2 = [
  { name: "Spider Roll", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-180.jpg?ssl=1" },
  { name: "Lotus Roll", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-55.jpg?ssl=1" },
  { name: "Yellowtail Jalapeño Salsa", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-28.jpg?ssl=1" },
  { name: "Oysters", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-235.jpg?ssl=1" },
  { name: "Rock Shrimp Walnut", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-22.jpg?ssl=1" },
  { name: "Crispy Pork Belly", src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-127.jpg?ssl=1" },
];

function GalleryItem({ item }: { item: { name: string; src: string } }) {
  return (
    <div className="relative flex-shrink-0 w-[280px] h-[200px] rounded-xl overflow-hidden group border border-transparent hover:border-[rgba(201,168,76,0.35)] transition-all duration-300 mx-2">
      <Image
        src={item.src}
        alt={item.name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,11,0.65)] via-[rgba(10,10,11,0.05)] to-transparent" />
      {/* Name tooltip on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-1 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <p
          className="text-xs text-[#c9a84c] italic leading-snug"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {item.name}
        </p>
      </div>
    </div>
  );
}

export default function GalleryRow() {
  const ref = useScrollReveal();
  // Duplicate each row for seamless loop
  const r1 = [...row1, ...row1];
  const r2 = [...row2, ...row2];

  return (
    <section
      id="gallery"
      ref={ref as React.RefObject<HTMLElement>}
      className="opacity-0 py-20"
      style={{ background: "var(--pier-bg)" }}
    >
      {/* Header */}
      <div className="text-center mb-10 px-6">
        <div className="gold-divider mb-6">
          <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
        </div>
        <h2
          className="text-4xl sm:text-5xl font-bold text-[#f0ede8]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          From Our Kitchen
        </h2>
        <p
          className="mt-3 text-sm text-[#9b9690] tracking-wide"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Every plate tells a story
        </p>
      </div>

      {/* Row 1 — scrolls left */}
      <div
        className="overflow-hidden mb-4"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      >
        <div className="marquee-track-left flex w-max">
          {r1.map((item, i) => (
            <GalleryItem key={`r1-${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div
        className="overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      >
        <div className="marquee-track-right flex w-max">
          {r2.map((item, i) => (
            <GalleryItem key={`r2-${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
