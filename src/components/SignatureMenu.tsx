import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MENU_CATEGORIES } from "../data/soulCoutureData";

const SignatureMenu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-white border-b gold-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B66C50] font-semibold">
              Signature Menu
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#54232F]">
              A Taste of Soul. A Touch of Couture.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50] transition-colors shrink-0"
          >
            Ask About Today&apos;s Menu
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {MENU_CATEGORIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group rounded-3xl overflow-hidden bg-[#FFF5E9] border gold-rule shadow-soft hover:-translate-y-1.5 transition-all flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-[#E8D9C7]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#54232F]/90 text-[#FFF5E9] text-[11px] font-medium">
                  {item.highlightNote}
                </span>
              </div>
              <div className="p-6 space-y-2 flex-1">
                <h3 className="text-2xl font-serif font-semibold text-[#54232F]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#35251F]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureMenu;