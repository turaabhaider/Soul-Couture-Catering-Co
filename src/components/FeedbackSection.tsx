import React from "react";
import { Star, ExternalLink } from "lucide-react";
import { BRAND_INFO } from "../data/soulCoutureData";

const FeedbackSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#54232F] text-[#FFF5E9]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
        <span className="text-xs uppercase tracking-[0.26em] text-[#C5A36A] font-semibold">
          Facebook Reviews
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
          Loved for the Flavor. Remembered for the Experience.
        </h2>
        <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-5 rounded-3xl bg-[#FFF5E9] text-[#35251F] shadow-card">
          <div className="flex items-center gap-1 text-[#C5A36A]" aria-label="5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} fill="currentColor" />
            ))}
          </div>
          <div className="text-left">
            <p className="font-serif text-2xl font-bold text-[#54232F]">
              100% Recommendation Rating
            </p>
            <p className="text-xs text-[#35251F]/75">
              Reported from 24 reviews on Soul Couture Catering Co.&apos;s
              Facebook page
            </p>
          </div>
        </div>
        <div>
          <a
            href={BRAND_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C5A36A] text-[#FFF5E9] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C5A36A] hover:text-[#35251F] transition-colors"
          >
            View Facebook Page
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;