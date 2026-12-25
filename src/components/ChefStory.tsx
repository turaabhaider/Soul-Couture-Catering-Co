import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Utensils } from "lucide-react";
import { BRAND_INFO, CHEF_TIMELINE } from "../data/soulCoutureData";

const ChefStory: React.FC = () => {
  return (
    <section id="story" className="py-24 bg-[#E8D9C7]/45 border-b gold-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-[2rem] overflow-hidden bg-white p-3 border gold-rule shadow-card">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb4c?auto=format&fit=crop&w=900&q=80"
                alt="Executive Chef portrait placeholder for Jasmine Hicks-Dees"
                loading="lazy"
                className="w-full h-[420px] object-cover rounded-[1.5rem]"
              />
            </div>
            <div className="rounded-2xl bg-[#54232F] text-[#FFF5E9] p-5 border border-[#C5A36A]/40">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A36A] font-semibold">
                Executive Chef
              </p>
              <p className="font-serif text-2xl text-white mt-0.5">
                {BRAND_INFO.chef}
              </p>
              <p className="text-xs text-[#FFF5E9]/75 mt-1">
                Formerly {BRAND_INFO.formerName} · {BRAND_INFO.location}
              </p>
            </div>
          </motion.div>

          {/* Story, Timeline & Voyage Feature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.24em] text-[#B66C50] font-semibold">
              Our Story
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#54232F]">
              Meet the Chef Behind the Soul.
            </h2>

            <div className="space-y-4 text-base text-[#35251F]/85 leading-relaxed">
              <p>
                Led by Executive Chef Jasmine Hicks-Dees, Soul Couture Catering
                Co. is built on a passion for food, creativity, and bringing
                people together through memorable meals.
              </p>
              <p>
                Beginning her culinary journey with desserts such as peach
                cobbler, Chef Jasmine expanded her passion into everyday
                soul-food meals, specialty dishes, and catering for life&apos;s
                special moments.
              </p>
              <p>
                Formerly known as J&apos;s Catering, Soul Couture Catering Co.
                continues that culinary journey with a refreshed identity and a
                commitment to serving flavorful food across the Greater Toledo
                region.
              </p>
            </div>

            {/* Culinary Journey Timeline */}
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {CHEF_TIMELINE.map((step) => (
                <div
                  key={step.stage}
                  className="rounded-2xl bg-white p-5 border gold-rule shadow-soft space-y-2"
                >
                  <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B66C50] font-bold">
                    <Utensils size={12} />
                    <span>{step.stage}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#54232F]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#35251F]/75 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Voyage Michigan Editorial Note */}
            <div className="rounded-2xl bg-white/90 border-l-4 border-[#C5A36A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B66C50] font-bold">
                  Editorial Spotlight
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#54232F]">
                  Featured in Voyage Michigan Magazine
                </h3>
                <p className="text-xs text-[#35251F]/75">
                  Highlighting Chef Jasmine&apos;s journey and creative vision
                  in the region.
                </p>
              </div>
              <a
                href={BRAND_INFO.voyageSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#54232F] text-[#FFF5E9] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B66C50] transition-colors"
              >
                Read Feature
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChefStory;