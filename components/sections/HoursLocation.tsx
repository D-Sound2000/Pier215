"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function HoursLocation() {
  const ref = useScrollReveal();

  return (
    <section
      id="hours"
      ref={ref as React.RefObject<HTMLElement>}
      className="opacity-0 py-24 px-6"
      style={{ background: "var(--pier-bg)" }}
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
            Hours &amp; Location
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* LEFT: Map */}
          <div className="rounded-2xl overflow-hidden border border-[rgba(201,168,76,0.15)] h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3224.8!2d-115.2694!3d36.0495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8c4b1d4b1d4b1%3A0x1234!2s7060+S+Durango+Dr+STE+101%2C+Las+Vegas%2C+NV+89113!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(0.3) invert(0.9) contrast(0.9)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pier 215 Location"
            />
          </div>

          {/* RIGHT: Hours + info */}
          <div
            className="rounded-2xl p-8 border border-[rgba(201,168,76,0.15)]"
            style={{ background: "#111114" }}
          >
            {/* Hours */}
            <h3
              className="text-xl font-semibold text-[#c9a84c] mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Hours
            </h3>
            <table className="w-full mb-8">
              <tbody
                className="text-sm"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {[
                  {
                    meal: "Lunch",
                    days: "Mon – Sat",
                    time: "11:00am – 3:00pm",
                  },
                  {
                    meal: "Dinner",
                    days: "Mon – Thu",
                    time: "5:00pm – 10:00pm",
                  },
                  { meal: "", days: "Fri – Sat", time: "5:00pm – 11:00pm" },
                  { meal: "", days: "Sunday", time: "4:00pm – 9:00pm" },
                  {
                    meal: "Happy Hour",
                    days: "Mon – Fri",
                    time: "2:30pm – 5:30pm",
                  },
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-[rgba(201,168,76,0.08)]"
                  >
                    <td className="py-2.5 text-[#c9a84c] font-medium w-28">
                      {row.meal}
                    </td>
                    <td className="py-2.5 text-[#9b9690]">{row.days}</td>
                    <td className="py-2.5 text-[#f0ede8] text-right">
                      {row.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Address */}
            <div className="mb-6">
              <h3
                className="text-xl font-semibold text-[#c9a84c] mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Address
              </h3>
              <p
                className="text-[#9b9690] text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                7060 S Durango Dr STE 101
                <br />
                Las Vegas, NV 89113
              </p>
            </div>

            {/* Phone */}
            <div className="mb-6">
              <h3
                className="text-xl font-semibold text-[#c9a84c] mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Contact
              </h3>
              <p
                className="text-sm"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                <a
                  href="tel:7025863311"
                  className="text-[#f0ede8] hover:text-[#c9a84c] transition-colors"
                >
                  Reservations: 702.586.3311
                </a>
                <br />
                <a
                  href="tel:7022746177"
                  className="text-[#9b9690] hover:text-[#c9a84c] transition-colors"
                >
                  To-go: 702.274.6177
                </a>
              </p>
            </div>

            {/* Social icons */}
            <div className="flex gap-4">
              {[
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/pier215lv/",
                  icon: "📷",
                },
                {
                  label: "Facebook",
                  href: "https://www.facebook.com/pier215lv",
                  icon: "📘",
                },
                {
                  label: "Yelp",
                  href: "https://www.yelp.com/biz/pier-215-las-vegas-2",
                  icon: "⭐",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#9b9690] hover:text-[#c9a84c] transition-colors duration-200 group"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                    {social.icon}
                  </span>
                  <span className="text-xs tracking-widest uppercase">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
