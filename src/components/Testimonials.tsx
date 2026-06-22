import { useState, useEffect } from "react";
import { TESTIMONIALS } from "../data";
import { ChevronLeft, ChevronRight, MessageSquare, Star, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000); // 6s auto loop
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="reviews" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Decorative accent layers */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-gold/3 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* LEFT COLUMN: Google badge status */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase">
              <span className="h-[1px] w-8 bg-gold"></span>
              TESTED & VERIFIED
            </div>

            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
              Why Members <br className="hidden lg:block" />
              <span className="text-gold">Love Our Vibe</span>
            </h2>

            <p className="font-sans text-base text-[#BDBDBD] font-light mb-8 max-w-lg mx-auto lg:mx-0">
              Check out genuine words written by athletes who live the routine. Experience real transparency built of physical outputs, without deceptive marketing.
            </p>

            {/* Google Badge Card */}
            <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 p-6 rounded-lg max-w-sm mx-auto lg:mx-0 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-8 h-8 bg-gold/5 rounded-tr-lg rounded-bl-2xl"></div>
              
              <div className="flex items-center gap-4 mb-4">
                {/* Simulated high quality Google icon */}
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold font-display text-xl tracking-tighter text-blue-500 shadow-md">
                  G
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Google Feed</h4>
                  <p className="font-sans text-xs text-gray-400">Verified Thane reviews</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="font-display font-black text-3xl text-white">4.5★</span>
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold stroke-gold" />
                  ))}
                </div>
              </div>

              <p className="font-sans text-xs text-[#BDBDBD] font-light">
                Avg. Rating based on <strong className="text-white font-semibold">149 verified reviews</strong>.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Active Testimonials slide carousel */}
          <div className="lg:col-span-7 w-full">
            <div className="relative bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-lg p-8 sm:p-12 shadow-2xl overflow-hidden">
              {/* Double quotes graphic block */}
              <div className="absolute top-6 right-8 text-white/[0.02] font-display font-black text-9xl leading-none select-none pointer-events-none">
                “
              </div>

              {/* Slider frame */}
              <div className="min-h-[220px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col h-full justify-between"
                  >
                    {/* Testimonial Quote */}
                    <div>
                      <div className="flex text-gold mb-6">
                        {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-4.5 h-4.5 fill-gold stroke-gold" />
                        ))}
                      </div>

                      <p className="font-sans text-sm sm:text-base text-[#BDBDBD] font-light leading-relaxed italic mb-8">
                        "{TESTIMONIALS[activeIndex].text}"
                      </p>
                    </div>

                    {/* Review Author detail */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/40">
                        <img
                          src={TESTIMONIALS[activeIndex].photo}
                          alt={TESTIMONIALS[activeIndex].name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-white text-sm">
                          {TESTIMONIALS[activeIndex].name}
                        </h4>
                        <span className="font-mono text-[10px] text-gold tracking-widest uppercase">
                          {TESTIMONIALS[activeIndex].role}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Controls inside card footer */}
              <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-8">
                {/* Simple carousel dot indicators */}
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1 rounded-sm transition-all duration-300 ${
                        idx === activeIndex ? "w-6 bg-gold" : "w-1.5 bg-white/20"
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    ></button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded-sm bg-[#111111]/80 hover:bg-gold hover:text-black text-gray-300 transition-colors border border-white/5"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded-sm bg-[#111111]/80 hover:bg-gold hover:text-black text-gray-300 transition-colors border border-white/5"
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
