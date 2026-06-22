import { ABOUT_FEATURES, AboutCard } from "../data";
import * as Icons from "lucide-react";
import { motion } from "motion/react";

const getIcon = (name: string) => {
  const IconComponent = (Icons as any)[name];
  // Fallback to Dumbbell if exact key missing
  if (IconComponent) {
    return <IconComponent className="w-6 h-6 text-gold stroke-[2]" />;
  }
  return <Icons.Dumbbell className="w-6 h-6 text-gold stroke-[2]" />;
};

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Absolute decorative gradient highlights */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-gold/3 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-gold/2 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading Description */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase"
          >
            <span className="h-[1px] w-8 bg-[#FFD400]"></span>
            ABOUT FITVIBES
            <span className="h-[1px] w-8 bg-[#FFD400]"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-6"
          >
            Why Choose <span className="text-gold">FitVibes Gym</span>?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-[#BDBDBD] font-light leading-relaxed"
          >
            We are not just a gymnasium; we are a premium facility curated to provide the high-end physical assets, biomechanically pure training tools, and dynamic mentorship required to actualize extreme biological peaks.
          </motion.p>
        </div>

        {/* Dynamic Bento-like Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {ABOUT_FEATURES.map((feature: AboutCard, index: number) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 5) * 0.08 }}
                className="group relative bg-[#111111]/80 backdrop-blur-md rounded-lg p-6 border border-white/5 hover:border-gold/30 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Glowing Corner Accent */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-gold/10 rounded-tr-lg rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                <div>
                  {/* Floating Circle Icon */}
                  <div className="w-12 h-12 rounded-lg bg-gold/5 border border-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/10 group-hover:border-gold/30 transition-colors">
                    {getIcon(feature.iconName)}
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-gold transition-colors duration-200">
                    {feature.title}
                  </h3>
                </div>

                <p className="font-sans text-xs text-[#BDBDBD] leading-relaxed mt-1">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
