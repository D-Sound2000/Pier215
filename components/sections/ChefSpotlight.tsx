"use client";
import Image from "next/image";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ChefSpotlight() {
  const ref = useScrollReveal();

  return (
    <section
      id="chef"
      ref={ref as React.RefObject<HTMLElement>}
      className="opacity-0 py-24 px-6"
      style={{ background: "var(--pier-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="gold-divider mb-6">
            <span className="text-[rgba(201,168,76,0.4)] text-lg">✦</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#f0ede8]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Meet the Chef
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* LEFT: Text block */}
          <div className="lg:w-[60%] order-2 lg:order-1">
            <p
              className="text-sm tracking-[0.25em] uppercase text-[#c9a84c] mb-4"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
              }}
            >
              Executive Chef & Owner
            </p>
            <h3
              className="text-3xl sm:text-4xl font-bold text-[#f0ede8] mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ted Jung
            </h3>
            <div
              className="space-y-4 text-[#9b9690] leading-relaxed"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <p>
                Chef Ted Jung has dedicated his career to the art of Japanese
                cuisine, honing his craft across the finest kitchens in Asia
                and North America. His philosophy centers on the Japanese
                concept of <em className="text-[#c9a84c]">shokunin</em> —
                absolute mastery through tireless dedication.
              </p>
              <p>
                At Pier 215, Chef Ted weaves together the meticulous precision
                of Japanese technique with the bold, heartwarming flavors of
                Italian tradition. The result is a dining experience unlike
                any other in Las Vegas — one that honors the purity of
                exceptional seafood while celebrating the creativity of fusion
                cuisine.
              </p>
              <p>
                Known for sourcing from the same premium fish vendors supplying
                the Strip&apos;s most acclaimed restaurants, Chef Ted delivers
                five-star quality in an inviting, neighborhood-restaurant
                atmosphere.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              {[
                { label: "Specialty", value: "Sushi & Sashimi" },
                { label: "Style", value: "Japanese-Italian Fusion" },
                { label: "Est.", value: "Pier 215, 2016" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span
                    className="text-xs tracking-widest uppercase text-[#9b9690]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="text-[#c9a84c] font-medium"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: 3D Card */}
          <div className="lg:w-[40%] order-1 lg:order-2 flex justify-center w-full">
            <CardContainer containerClassName="py-6 w-full flex justify-center">
              <CardBody
                className="rounded-2xl overflow-visible p-6 h-auto w-[20rem] sm:w-[28rem]"
                style={{
                  background: "#111114",
                  border: "1px solid rgba(201,168,76,0.15)",
                }}
              >
                <CardItem
                  translateZ={50}
                  className="w-full mb-2"
                >
                  <h4
                    className="text-xl text-[#c9a84c] font-semibold"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Chef Ted Jung
                  </h4>
                </CardItem>

                <CardItem
                  translateZ={60}
                  className="w-full mb-4"
                >
                  <p
                    className="text-sm text-[#9b9690] italic"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Executive Chef &amp; Owner
                  </p>
                </CardItem>

                <CardItem
                  translateZ={100}
                  className="w-full mb-4 relative"
                >
                  <div className="relative w-full h-72 rounded-xl overflow-hidden">
                    <Image
                      src="https://i0.wp.com/www.pier215restaurant.com/wp-content/uploads/2016/12/chef_ted_jung.jpg?resize=440,660&ssl=1"
                      alt="Chef Ted Jung"
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent" />
                  </div>
                </CardItem>

                <CardItem
                  translateZ={30}
                  className="w-full mb-4"
                >
                  <p
                    className="text-sm text-[#9b9690] leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Renowned for his mastery of sushi, sashimi, and
                    Japanese-Italian fusion. Chef Ted brings decades of fine
                    dining experience to every plate at Pier 215.
                  </p>
                </CardItem>

                <CardItem
                  translateZ={20}
                  className="w-full"
                >
                  <a
                    href="#reservations"
                    className="text-sm text-[#c9a84c] hover:text-[#e8c97a] transition-colors duration-200 tracking-wide"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    View Full Profile →
                  </a>
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
