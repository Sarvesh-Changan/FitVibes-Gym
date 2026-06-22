import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { GYM_STATS } from "../data";
import { Play, TrendingUp, Sparkles, ShieldCheck } from "lucide-react";

// Reusable micro-counter component that ticks up on view
function StatCounter({ targetValue, suffix = "" }: { targetValue: number; suffix?: string }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const stepTime = Math.max(Math.floor(duration / targetValue), 15);
    const timer = setInterval(() => {
      start += Math.ceil(targetValue / 40);
      if (start >= targetValue) {
        setCurrent(targetValue);
        clearInterval(timer);
      } else {
        setCurrent(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetValue]);

  return (
    <span ref={ref} className="font-display font-black text-white">
      {current}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const handleScrollToSection = (id: string) => {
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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] pt-24"
    >
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920"
          alt="Premium Gym Interior"
          className="w-full h-full object-cover opacity-35 object-center scale-105 transform motion-safe:animate-[pulse_10s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        {/* Dark radial and linear gradients for perfect high-end contrast and cinematic depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-[#050505]/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-transparent to-dark-bg/40"></div>
        {/* Glowing Ambient Shapes */}
        <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] rounded-full bg-gold/5 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[25vw] h-[25vw] rounded-full bg-gold/5 blur-[100px] pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Main Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Tagline Widget */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-center lg:self-start items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 shadow-inner"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="font-mono text-[10px] sm:text-xs text-gold font-bold tracking-[3px] uppercase">
                THE PREMIER FITNESS DESTINATION
              </span>
            </motion.div>

            {/* Main Header */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-black text-4xl sm:text-6xl xl:text-7xl text-white tracking-tight leading-[1.05] mb-6"
            >
              TRANSFORM YOUR <span className="gold-gradient-text">BODY.</span>
              <br />
              TRANSFORM YOUR <span className="text-gold">LIFE.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-10"
            >
              Train on world-renowned <strong className="text-white font-semibold">BodyShape equipment</strong> under expert instruction, within an exclusive, high-energy environment built to unlock your absolute strength peak.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-14"
            >
              <button
                onClick={() => handleScrollToSection("contact")}
                className="w-full sm:w-auto relative px-8 py-4 rounded-sm font-display font-black text-xs text-black uppercase tracking-[0.15em] bg-gold shadow-[0_0_20px_rgba(255,212,0,0.3)] hover:shadow-[0_0_30px_rgba(255,212,0,0.5)] transition-all duration-300 hover:scale-[1.02]"
              >
                JOIN NOW
              </button>

              <button
                onClick={() => handleScrollToSection("membership")}
                className="w-full sm:w-auto relative px-8 py-4 rounded-sm font-display font-bold text-xs text-white uppercase tracking-[0.15em] bg-[#1A1A1A] border border-white/10 hover:border-gold hover:bg-gold/5 transition-all duration-300"
              >
                EXPLORE PLANS
              </button>
            </motion.div>
          </div>

          {/* Interactive Cinematic Graphic Panel (Right) */}
          <div className="lg:col-span-5 hidden lg:block relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative aspect-square w-full max-w-[450px] mx-auto"
            >
              {/* Outer Golden Halo Rings */}
              <div className="absolute inset-0 rounded-3xl border border-gold/10 transform rotate-6 scale-95 pointer-events-none"></div>
              <div className="absolute inset-0 rounded-3xl border border-white/5 transform -rotate-3 scale-100 pointer-events-none"></div>
              
              {/* Inner Glamour Box */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden glass-card p-2 border border-white/10 z-10">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800"
                    alt="Lifting Weight trainer"
                    className="w-full h-full object-cover object-top opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent"></div>

                  {/* Micro Floating HUD widgets */}
                  <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">ACTIVE HYPERTROPHY</p>
                      <h4 className="font-display font-extrabold text-sm text-white">FITVIBES WORKOUT PLAN</h4>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-gold" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Real-Time Render of Gym Statistics Slider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="border-t border-white/5 pt-12 mt-4"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {GYM_STATS.map((stat, i) => {
              // Parse out numeric parts of stats for animation
              let isNumeric = false;
              let parsedVal = 0;
              let suffix = "";
              
              if (stat.value.includes("+")) {
                isNumeric = true;
                parsedVal = parseInt(stat.value.replace("+", ""), 10);
                suffix = "+";
              } else if (stat.value.includes("★")) {
                isNumeric = true;
                parsedVal = parseFloat(stat.value.replace("★", ""));
                // Special float format handle or manually render
                suffix = "★";
              } else if (stat.value === "149+") {
                isNumeric = true;
                parsedVal = 149;
                suffix = "+";
              }

              return (
                <div
                  key={i}
                  className="bg-dark-secondary/40 backdrop-blur-sm p-5 rounded-2xl border border-white/5 shadow-xl hover:bg-dark-secondary/70 transition-all duration-300"
                >
                  <div className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white mb-1.5 flex items-center">
                    {isNumeric && suffix === "+" ? (
                      <StatCounter targetValue={parsedVal} suffix={suffix} />
                    ) : isNumeric && suffix === "★" ? (
                      <span className="text-white">4.5★</span>
                    ) : (
                      <span className="text-white">{stat.value}</span>
                    )}
                  </div>
                  <div className="text-xs font-sans text-gold font-bold uppercase tracking-wider mb-0.5">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-gray-500 font-sans font-medium">
                    {stat.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
