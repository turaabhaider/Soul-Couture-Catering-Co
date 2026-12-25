import React from "react";
import { Mail, MapPin } from "lucide-react";
import { BRAND_INFO, NAV_LINKS } from "../data/soulCoutureData";
import { FacebookIcon } from "./SocialIcons";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#35251F] text-[#FFF5E9]/85 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FFF5E9]/15">
          <div className="space-y-3">
            <h3 className="font-serif text-3xl font-semibold text-white">
              Soul Couture Catering Co.
            </h3>
            <p className="text-sm text-[#FFF5E9]/75 leading-relaxed">
              Luxury soul-food flavors, family meal plates, desserts, and event
              catering led by Executive Chef Jasmine Hicks-Dees.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A36A]">
              <MapPin size={14} /> {BRAND_INFO.location} · {BRAND_INFO.serviceArea}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xl text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FFF5E9]/75 hover:text-[#C5A36A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl text-white mb-4">
              Menu &amp; Catering
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#menu" className="text-[#FFF5E9]/75 hover:text-[#C5A36A]">
                  Soul Food Favorites
                </a>
              </li>
              <li>
                <a href="#menu" className="text-[#FFF5E9]/75 hover:text-[#C5A36A]">
                  Jerk Chicken Alfredo
                </a>
              </li>
              <li>
                <a href="#menu" className="text-[#FFF5E9]/75 hover:text-[#C5A36A]">
                  Peach Cobbler &amp; Desserts
                </a>
              </li>
              <li>
                <a
                  href="#catering"
                  className="text-[#FFF5E9]/75 hover:text-[#C5A36A]"
                >
                  Graduation Catering
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl text-white mb-4">Connect</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BRAND_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-[#FFF5E9]/80 hover:text-[#C5A36A]"
                >
                  <Mail size={15} /> {BRAND_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#C5A36A] hover:text-white"
                >
                  <FacebookIcon size={16} /> Soul Couture on Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF5E9]/65">
          <p>
            © {new Date().getFullYear()} Soul Couture Catering Co. All rights
            reserved.
          </p>
          <p className="text-[#C5A36A]">
            Prototype by Dixio for Soul Couture Catering Co.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;