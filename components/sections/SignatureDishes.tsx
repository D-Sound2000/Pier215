"use client";
import Image from "next/image";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

const dishes = [
  {
    name: "Angry Lobster Roll",
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-66.jpg?ssl=1",
    span: "row-span-2",
    tag: "Chef's Favourite",
  },
  {
    name: "Grilled Hamachi Kama",
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-146.jpg?ssl=1",
    span: "",
    tag: "Seasonal",
  },
  {
    name: "Flaming Ahi Roll",
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-109.jpg?ssl=1",
    span: "",
    tag: "Signature",
  },
  {
    name: "Baked King Crab Leg",
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-225.jpg?ssl=1",
    span: "col-span-2",
    tag: "Market Price",
  },
  {
    name: "Crispy Rice with Spicy Tuna",
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-136.jpg?ssl=1",
    span: "",
    tag: "Popular",
  },
  {
    name: "Asian Style Bouillabaisse",
    src: "https://i0.wp.com/www.pier215restaurant.com/wp-content/gallery-bank/original-images/611063302-102.jpg?ssl=1",
    span: "",
    tag: "Fusion",
  },
];

export default function SignatureDishes() {
  const sectionRef = useScrollReveal();
  const gridRef = useStaggerReveal();

  return (
    <section
      id="menu"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="opacity-0 py-24 px-6"
      style={{ background: "var(--pier-surface)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="gold-divider mb-6">
            <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
          </div>
          <p
            className="text-sm tracking-[0.25em] uppercase text-[#c9a84c] mb-3"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
            }}
          >
            Crafted with precision, served with intention
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#f0ede8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Signature Dishes
          </h2>
        </div>

        {/* Bento grid — staggered entrance */}
        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="stagger-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px]"
        >
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className={`stagger-item relative overflow-hidden rounded-2xl group cursor-pointer ${dish.span}`}
              style={{ background: "#111114" }}
            >
              <Image
                src={dish.src}
                alt={dish.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                style={{ transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
              {/* Base overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,11,0.8)] via-[rgba(10,10,11,0.1)] to-transparent" />
              {/* Hover gold tint */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(201,168,76,0.25)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              {/* Tag pill */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] tracking-widest uppercase text-[#0a0a0b] bg-[#c9a84c] font-semibold"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {dish.tag}
                </span>
              </div>
              {/* Dish name */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p
                  className="text-lg text-[#f0ede8] italic mb-1.5"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {dish.name}
                </p>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span
                    className="text-[10px] text-[#c9a84c] tracking-widest uppercase"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    View Menu
                  </span>
                  <span className="text-[#c9a84c] text-xs">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
