import { useState, useEffect } from "react";
import { MessageSquare, Phone, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-top"
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="p-3.5 rounded-sm bg-dark-secondary/90 hover:bg-gold text-white hover:text-black hover:scale-110 active:scale-95 transition-all duration-200 border border-white/10 shadow-2xl backdrop-blur-md cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Call Now Button */}
      <a
        href="tel:+919082490649"
        className="p-3.5 rounded-sm bg-blue-600 hover:bg-blue-500 text-white hover:scale-110 active:scale-95 transition-all duration-200 shadow-2xl flex items-center justify-center relative group"
        aria-label="Call gym"
      >
        <Phone className="w-5 h-5 fill-white" />
        
        {/* Tooltip widget */}
        <span className="absolute right-full mr-3.5 bg-black border border-white/10 text-[10px] font-mono tracking-wider font-bold text-white px-2.5 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          +91 90824 90649
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919082490649?text=Hello%20FitVibes%20Gym%2C%20I%27d%20like%20to%20inquire%20about%20your%20membership%20packages."
        target="_blank"
        rel="noopener noreferrer"
        className="p-3.5 rounded-sm bg-emerald-600 hover:bg-emerald-500 text-white hover:scale-110 active:scale-95 transition-all duration-200 shadow-2xl flex items-center justify-center relative group"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
        
        {/* Pulsing ring indicator */}
        <span className="absolute inset-0 rounded-sm border border-emerald-500 animate-ping opacity-60"></span>

        <span className="absolute right-full mr-3.5 bg-black border border-white/10 text-[10px] font-mono tracking-wider font-bold text-white px-2.5 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WHATSAPP CHAT
        </span>
      </a>
    </div>
  );
}
