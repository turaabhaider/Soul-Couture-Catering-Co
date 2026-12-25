import React from "react";
import { BRAND_INFO, SOCIAL_FEED_ITEMS } from "../data/soulCoutureData";
import { FacebookIcon } from "./SocialIcons";

const SocialSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t gold-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B66C50] font-semibold">
            Social Updates
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#54232F]">
            Follow the Flavor.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {SOCIAL_FEED_ITEMS.map((item) => (
            <a
              key={item.id}
              href={BRAND_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden aspect-square bg-[#E8D9C7] shadow-soft"
            >
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#54232F]/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white">
                <span className="font-serif text-xl leading-tight">
                  {item.label}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <a
            href={BRAND_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50] transition-colors shadow-soft"
          >
            <FacebookIcon size={18} />
            Follow Soul Couture on Facebook
          </a>
        </div>
      </div>
    </section>
  );
};

export default SocialSection;