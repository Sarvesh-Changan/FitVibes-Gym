import { Dumbbell, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function CtaBanner() {
  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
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
    <section className="py-20 bg-dark-bg relative overflow-hidden">
      {/* Intense dark lighting overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1500"
          alt="Cinematic background"
          className="w-full h-full object-cover opacity-15"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/85 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-gold/5 blur-[120px] pointer-events-none"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-lg p-8 sm:p-14 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle gold decoration banner rails */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold"></div>

          <div className="flex items-center justify-center gap-2 text-gold text-[10px] font-bold tracking-[0.3em] mb-6 uppercase">
            <span className="h-[1px] w-8 bg-gold"></span>
            NO EXCUSES PROTOCOLS
            <span className="h-[1px] w-8 bg-gold"></span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-4 uppercase leading-tight">
            YOUR FITNESS JOURNEY <br className="sm:hidden" />
            <span className="text-gold">STARTS TODAY</span>
          </h2>

          <p className="font-sans text-xs sm:text-base text-[#BDBDBD] font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Don't wait for folders of tomorrows. Start transforming your biology today. Access the highest-grade BodyShape systems in Kalwa now.
          </p>

          <button
            onClick={handleScrollToContact}
            className="px-8 py-4 rounded-sm font-display font-black text-xs uppercase tracking-[0.15em] text-black bg-gold shadow-[0_0_20px_rgba(255,212,0,0.3)] hover:shadow-[0_0_30px_rgba(255,212,0,0.5)] transition-all duration-300 hover:scale-[1.02]"
          >
            BOOK FREE TRIAL
          </button>
        </motion.div>
      </div>
    </section>
  );
}
