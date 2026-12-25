import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../data/soulCoutureData";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFF5E9]/95 backdrop-blur-md border-b gold-rule shadow-sm"
          : "bg-[#FFF5E9] border-b gold-rule"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#home" className="flex flex-col leading-none shrink-0">
          <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#54232F]">
            Soul Couture
          </span>
          <span className="text-[9px] uppercase tracking-[0.26em] text-[#B66C50] font-semibold mt-0.5">
            Catering Co. · Toledo, OH
          </span>
        </a>

        <nav className="hidden xl:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.18em] font-semibold text-[#35251F]/80 hover:text-[#54232F] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href="#menu"
            className="px-4 py-2 rounded-full border border-[#54232F]/25 text-xs uppercase tracking-[0.14em] font-semibold text-[#54232F] hover:bg-[#E8D9C7]/60 transition-colors"
          >
            Explore Our Menu
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-[#54232F] text-[#FFF5E9] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B66C50] transition-colors shadow-soft"
          >
            Request Catering
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-full text-[#54232F] hover:bg-[#E8D9C7]/60"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#FFF5E9] border-b gold-rule"
            aria-label="Mobile navigation"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-[#54232F] py-1.5 border-b gold-rule"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-2.5 pt-3">
                <a
                  href="#menu"
                  onClick={() => setIsOpen(false)}
                  className="text-center px-5 py-3 rounded-full border border-[#54232F]/30 text-[#54232F] text-sm font-semibold"
                >
                  Explore Our Menu
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="text-center px-5 py-3 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold"
                >
                  Request Catering
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;