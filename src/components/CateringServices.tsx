import React from "react";
import { ArrowRight } from "lucide-react";
import { CATERING_EVENTS } from "../data/soulCoutureData";

const CateringServices: React.FC = () => {
  return (
    <section id="catering" className="py-24 bg-[#FFF5E9] border-b gold-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B66C50] font-semibold">
              Catering &amp; Event Services
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#54232F]">
              Make Every Celebration Delicious.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#35251F]/80 leading-relaxed">
            Planning something special? Let Soul Couture Catering Co. help bring
            your gathering together with flavorful food and thoughtful catering,
            including graduation catering packages.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {CATERING_EVENTS.map((event) => (
            <article
              key={event.id}
              className="group rounded-3xl overflow-hidden bg-white border gold-rule shadow-soft flex flex-col"
            >
              <div className="h-48 overflow-hidden bg-[#E8D9C7]">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 space-y-2 flex-1">
                <h3 className="text-2xl font-serif font-semibold text-[#54232F]">
                  {event.title}
                </h3>
                <p className="text-sm text-[#35251F]/75 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50] transition-colors shadow-soft group"
          >
            Request a Catering Quote
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CateringServices;