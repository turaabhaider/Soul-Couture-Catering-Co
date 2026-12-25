import React from "react";
import { MapPin, ArrowRight } from "lucide-react";

const STATES = [
  {
    name: "Ohio",
    tag: "Home Base · Toledo, Ohio",
    description:
      "Serving Toledo and surrounding Ohio communities with daily plates and event catering.",
  },
  {
    name: "Michigan",
    tag: "Tri-State Catering",
    description:
      "Extending soul-food spreads and celebrations across nearby Michigan communities.",
  },
  {
    name: "Indiana",
    tag: "Tri-State Catering",
    description:
      "Supporting gatherings and special events in surrounding Indiana areas.",
  },
];

const ServiceArea: React.FC = () => {
  return (
    <section className="py-24 bg-[#FFF5E9] border-b gold-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B66C50] font-semibold">
            Service Area
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#54232F]">
            Serving Soulful Flavor Across Three States.
          </h2>
          <p className="text-sm sm:text-base text-[#35251F]/80">
            Soul Couture Catering Co. proudly serves Toledo and surrounding
            communities across Ohio, Michigan, and Indiana.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {STATES.map((state) => (
            <div
              key={state.name}
              className="rounded-3xl bg-white p-7 border gold-rule shadow-soft space-y-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#E8D9C7]/70 text-[#54232F] flex items-center justify-center">
                <MapPin size={20} />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-[#54232F]">
                {state.name}
              </h3>
              <p className="text-xs uppercase tracking-[0.18em] text-[#B66C50] font-semibold">
                {state.tag}
              </p>
              <p className="text-sm text-[#35251F]/75 leading-relaxed">
                {state.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50] transition-colors shadow-soft group"
          >
            Ask About Catering in Your Area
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

export default ServiceArea;