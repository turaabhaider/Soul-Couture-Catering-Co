import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { BRAND_INFO } from "../data/soulCoutureData";

const HERO_PLATES = [
  {
    id: "spread",
    label: "Soul-Food Spread",
    caption: "Signature Catering Table",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1900&q=85",
  },
  {
    id: "alfredo",
    label: "Jerk Chicken Alfredo",
    caption: "Specialty Pasta Inspiration",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1900&q=85",
  },
  {
    id: "cobbler",
    label: "Peach Cobbler & Sweets",
    caption: "Dessert Roots & Finishes",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1900&q=85",
  },
];

const Hero: React.FC = () => {
  const [activePlate, setActivePlate] = useState(HERO_PLATES[0]);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-end overflow-hidden bg-[#35251F] text-[#FFF5E9]"
    >
      {/* Full-Bleed Background Photograph */}
      <AnimatePresence mode="wait">
        <motion.img
          key={activePlate.id}
          src={activePlate.image}
          alt={activePlate.label}
          initial={{ opacity: 0.4, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.4 }}
          transition={{ duration: 0.55 }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </AnimatePresence>

      {/* Warm Burgundy & Espresso Editorial Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#35251F]/95 via-[#54232F]/65 to-[#35251F]/35"
        aria-hidden="true"
      />

      {/* Subtle Gold Corner Frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 rounded-[2rem] border border-[#C5A36A]/35 z-10"
        aria-hidden="true"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 w-full pt-28 pb-10 sm:pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Left Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-8 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF5E9]/15 backdrop-blur-md border border-[#C5A36A]/45 text-[#FFF5E9] text-xs font-semibold tracking-wide">
              <Sparkles size={14} className="text-[#C5A36A]" />
              <span>Crafted with Passion. Served with Soul.</span>
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-[4.65rem] font-serif font-medium leading-[1.02] text-white">
              Where Soulful Flavor Meets{" "}
              <span className="italic text-[#E8D9C7]">
                Sophisticated Catering.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#FFF5E9]/90 leading-relaxed max-w-2xl">
              From comforting soul-food favorites to unforgettable catering
              experiences, Soul Couture Catering Co. brings passion, flavor, and
              a little extra love to every plate.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFF5E9] text-[#54232F] text-sm font-semibold hover:bg-[#E8D9C7] transition-colors shadow-soft group"
              >
                Explore Our Menu
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#54232F]/85 border border-[#C5A36A]/60 text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50] transition-colors"
              >
                Book Your Catering
              </a>
            </div>
          </motion.div>

          {/* Right Plate Switcher & Proof Card */}
          <div className="lg:col-span-4 space-y-3">
            <div className="rounded-2xl bg-[#35251F]/80 backdrop-blur-md border border-[#C5A36A]/40 p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#C5A36A] font-semibold">
                <span>{activePlate.caption}</span>
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FFF5E9] hover:text-[#C5A36A]"
                >
                  <Star size={12} className="text-[#C5A36A]" fill="currentColor" />
                  100% (24)
                </a>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {HERO_PLATES.map((plate) => {
                  const selected = plate.id === activePlate.id;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => setActivePlate(plate)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        selected
                          ? "bg-[#C5A36A] text-[#35251F]"
                          : "bg-white/10 text-[#FFF5E9]/85 hover:bg-white/20"
                      }`}
                    >
                      {plate.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="mt-9 pt-5 border-t border-[#FFF5E9]/20 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FFF5E9]/80">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-semibold text-[#E8D9C7]">
              Executive Chef Jasmine Hicks-Dees
            </span>
            <span>Formerly J&apos;s Catering</span>
            <span>Toledo, OH · OH, MI &amp; IN</span>
          </div>
          <a
            href={BRAND_INFO.emailHref}
            className="font-semibold text-[#C5A36A] hover:text-white transition-colors"
          >
            {BRAND_INFO.email}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;