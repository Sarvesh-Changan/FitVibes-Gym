import { CORE_FEATURES_GRID } from "../data";
import { CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-dark-secondary relative overflow-hidden">
      {/* Dynamic graphic accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/2 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/2 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase"
          >
            <span className="h-[1px] w-8 bg-gold"></span>
            THE FITVIBES ATTRIBUTES
            <span className="h-[1px] w-8 bg-gold"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-6"
          >
            Why Members <span className="text-gold">Love Us</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-[#BDBDBD] font-light leading-relaxed"
          >
            We optimize every single element of your workout experience to eliminate friction so you can commit 100% of your nervous energy directly to heavy, focused progress.
          </motion.p>
        </div>

        {/* Six Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CORE_FEATURES_GRID.map((feat, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-[#111111]/80 backdrop-blur-md border border-white/5 p-8 rounded-lg hover:border-gold/30 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Background micro grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,212,0,0.01)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none"></div>

                <div>
                  {/* Glowing header badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[9px] font-bold text-gold bg-gold/5 px-2.5 py-1 rounded-sm border border-gold/15 tracking-wider uppercase">
                      {feat.detail}
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-gold/30 group-hover:text-gold transition-colors duration-200" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-gold transition-colors duration-200">
                    {feat.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#BDBDBD] font-light leading-relaxed mb-6">
                    {feat.description}
                  </p>
                </div>

                {/* Footer Link Accent Decor */}
                <div className="flex items-center gap-1.5 pt-2 border-t border-white/[0.03] text-[10px] font-mono text-gray-500 group-hover:text-white transition-colors duration-300">
                  <span>FITVIBES APPROVED PROTOCOL</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
