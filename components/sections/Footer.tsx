export default function Footer() {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Our Chef", href: "#chef" },
    { label: "Reservations", href: "#reservations" },
    { label: "Order Online", href: "#order" },
  ];

  return (
    <footer
      className="relative pt-16 pb-10 px-6 overflow-hidden"
      style={{ background: "var(--pier-surface)" }}
    >
      {/* Top gold line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent 5%, rgba(201,168,76,0.35) 30%, rgba(201,168,76,0.55) 50%, rgba(201,168,76,0.35) 70%, transparent 95%)",
        }}
      />
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <span
            className="text-3xl font-bold tracking-[0.25em] text-[#f0ede8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            PIER 215
          </span>
          <div
            className="mt-1.5 h-px w-28"
            style={{
              background:
                "linear-gradient(to right, transparent, #c9a84c, transparent)",
            }}
          />
          <p
            className="text-xs text-[#9b9690] tracking-[0.25em] uppercase mt-3 italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Japanese-Italian Fusion · Las Vegas
          </p>
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap justify-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs tracking-widest uppercase text-[#9b9690] hover:text-[#c9a84c] transition-colors duration-200"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social icons — styled as text links */}
        <div className="flex gap-8">
          {[
            { label: "Instagram", href: "https://www.instagram.com/pier215lv/" },
            { label: "Facebook", href: "https://www.facebook.com/pier215lv" },
            { label: "Yelp", href: "https://www.yelp.com/biz/pier-215-las-vegas-2" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.25em] uppercase text-[rgba(155,150,144,0.6)] hover:text-[#c9a84c] transition-colors duration-200"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {social.label}
            </a>
          ))}
        </div>

        {/* Bottom separator */}
        <div
          className="w-full h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(201,168,76,0.2), transparent)",
          }}
        />

        {/* Phone & copyright row */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-8">
          <a
            href="tel:7025863311"
            className="text-sm text-[#9b9690] hover:text-[#c9a84c] transition-colors duration-200"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            702.586.3311
          </a>
          <span className="hidden sm:block text-[rgba(201,168,76,0.3)] text-xs">✦</span>
          <p
            className="text-xs text-[rgba(155,150,144,0.5)] text-center"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            © 2025 Pier 215. All rights reserved.
          </p>
          <span className="hidden sm:block text-[rgba(201,168,76,0.3)] text-xs">✦</span>
          <p
            className="text-xs text-[rgba(155,150,144,0.4)] text-center italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            7060 S Durango Dr, Las Vegas NV
          </p>
        </div>
      </div>
    </footer>
  );
}
