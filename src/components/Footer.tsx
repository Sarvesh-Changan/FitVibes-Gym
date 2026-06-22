import React from "react";
import { GYM_CONTACT } from "../data";
import { Dumbbell, Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-16 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Logo & Vibe Description */}
          <div className="space-y-4">
            <a href="#home" onClick={(e) => handleScrollTo(e, "home")} className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-sm bg-gold flex items-center justify-center font-display font-black text-black text-lg shadow-lg">
                FV
              </div>
              <span className="font-display font-black text-white text-lg tracking-wider">
                FIT<span className="text-gold">VIBES</span>
              </span>
            </a>
            <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
              Premium physical fitness, flawless BodyShape biomechanics, and dedicated hypertrophy programs inside Kalwa, Thane. Your peak biology actualization.
            </p>
          </div>

          {/* Quick links block */}
          <div>
            <h4 className="font-display font-medium text-xs uppercase tracking-[0.3em] text-white mb-6">
              QUICK SECTIONS
            </h4>
            <ul className="space-y-3.5 text-xs font-sans text-gray-500 font-light">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScrollTo(e, "about")}
                  className="hover:text-gold transition-colors"
                >
                  About FitVibes
                </a>
              </li>
              <li>
                <a
                  href="#equipment"
                  onClick={(e) => handleScrollTo(e, "equipment")}
                  className="hover:text-gold transition-colors"
                >
                  BodyShape Equipment
                </a>
              </li>
              <li>
                <a
                  href="#membership"
                  onClick={(e) => handleScrollTo(e, "membership")}
                  className="hover:text-gold transition-colors"
                >
                  Membership Subscriptions
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => handleScrollTo(e, "gallery")}
                  className="hover:text-gold transition-colors"
                >
                  Photo Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation link block 2 */}
          <div>
            <h4 className="font-display font-medium text-xs uppercase tracking-[0.3em] text-white mb-6">
              RECOGNITIONS
            </h4>
            <ul className="space-y-3.5 text-xs font-sans text-gray-500 font-light">
              <li>
                <a
                  href="#transformations"
                  onClick={(e) => handleScrollTo(e, "transformations")}
                  className="hover:text-gold transition-colors"
                >
                  Before & After
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => handleScrollTo(e, "reviews")}
                  className="hover:text-gold transition-colors"
                >
                  Verified Reviews
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, "contact")}
                  className="hover:text-gold transition-colors"
                >
                  Send Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact and coordinates */}
          <div className="space-y-4">
            <h4 className="font-display font-medium text-xs uppercase tracking-[0.3em] text-white mb-6">
              LOCATE
            </h4>
            
            <div className="space-y-3.5 text-xs font-sans text-gray-500 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-gold shrink-0" />
                <span className="leading-relaxed text-gray-400 font-normal">
                  Gaondevi Maidan, Opposite Station Road, Kalwa West, Thane 400605
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4.5 h-4.5 text-gold shrink-0" />
                <span className="text-gray-400 font-normal">+91 90824 90649</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Instagram className="w-4.5 h-4.5 text-gold shrink-0" />
                <a
                  href={GYM_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold underline text-gray-400 font-normal"
                >
                  @fitvibesgym_official
                </a>
              </div>
            </div>
          </div>

        </div>

        <hr className="border-white/5 my-10" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-gray-600 font-mono">
          <div>
            &copy; {currentYear} FitVibes Gym. All corporate rights reserved.
          </div>
          <div className="flex items-center gap-1.5 uppercase">
            <span>PREMIUM PLATINUM DESIGN</span>
            <Dumbbell className="w-3.5 h-3.5 text-gold" />
          </div>
        </div>

      </div>
    </footer>
  );
}
