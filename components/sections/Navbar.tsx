"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Our Chef", href: "#chef" },
  { label: "Press", href: "#press" },
  { label: "Reservations", href: "#reservations" },
  { label: "Order Online", href: "#order" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(10,10,11,0.92)] backdrop-blur-md border-b border-[rgba(201,168,76,0.15)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex flex-col items-start group">
            <span
              className="text-2xl font-bold tracking-[0.2em] text-[#f0ede8] group-hover:text-[#c9a84c] transition-colors duration-200"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              PIER 215
            </span>
            <span
              className="block h-px w-full"
              style={{
                background:
                  "linear-gradient(to right, #c9a84c, transparent)",
              }}
            />
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm tracking-widest uppercase text-[#9b9690] hover:text-[#c9a84c] transition-colors duration-200"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#reservations"
            className="hidden lg:inline-flex items-center px-5 py-2 border border-[#c9a84c] text-[#c9a84c] text-sm tracking-widest uppercase rounded-sm hover:bg-[#c9a84c] hover:text-[#0a0a0b] transition-all duration-200 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Reserve a Table
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Open menu"
          >
            <span className="block w-6 h-px bg-[#c9a84c]" />
            <span className="block w-6 h-px bg-[#c9a84c]" />
            <span className="block w-4 h-px bg-[#c9a84c]" />
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(10,10,11,0.97)" }}
      >
        <div className="flex flex-col h-full items-center justify-center gap-8 relative">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-[#9b9690] hover:text-[#c9a84c] text-3xl"
            aria-label="Close menu"
          >
            ✕
          </button>
          <span
            className="text-3xl font-bold tracking-[0.2em] text-[#c9a84c] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            PIER 215
          </span>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xl tracking-widest uppercase text-[#f0ede8] hover:text-[#c9a84c] transition-colors duration-200"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservations"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-8 py-3 border border-[#c9a84c] text-[#c9a84c] text-sm tracking-widest uppercase rounded-sm hover:bg-[#c9a84c] hover:text-[#0a0a0b] transition-all duration-200"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </>
  );
}
