import React from "react";
import { motion } from "framer-motion";
import { GALLERY_PHOTOS } from "../data/soulCoutureData";

const FoodGallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-white border-b gold-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B66C50] font-semibold">
            Food Gallery
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#54232F]">
            Made with Love. Presented with Style.
          </h2>
          <p className="text-sm text-[#35251F]/70">
            Representative culinary photography placeholders — replace with
            verified Soul Couture Catering Co. dishes as they are added.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 auto-rows-[260px]">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`group relative rounded-3xl overflow-hidden bg-[#E8D9C7] shadow-soft ${
                photo.span ?? ""
              }`}
            >
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-[#54232F]/85 via-[#54232F]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-[#FFF5E9]">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A36A] font-semibold">
                  {photo.category}
                </span>
                <span className="font-serif text-2xl text-white">
                  {photo.title}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodGallery;