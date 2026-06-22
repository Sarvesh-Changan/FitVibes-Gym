import { PREMIUM_EQUIPMENT, EquipmentFeature } from "../data";
import { Check, Dumbbell, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Equipment() {
  return (
    <section id="equipment" className="py-24 bg-dark-secondary relative overflow-hidden text-white">
      {/* Decorative floating grids */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold/3 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase"
          >
            <span className="h-[1px] w-8 bg-[#FFD400]"></span>
            ELITE MACHINE STANDARDS
            <span className="h-[1px] w-8 bg-[#FFD400]"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-6"
          >
            Train on Premium <span className="text-gold">BodyShape Equipment</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-[#BDBDBD] font-light leading-relaxed"
          >
            Settle for nothing less than biomechanical perfection. Our exclusive BodyShape series aligns with your natural muscle force patterns to maximize active recruitment and protect delicate joint capsules.
          </motion.p>
        </div>

        {/* Alternate Layout List */}
        <div className="space-y-24">
          {PREMIUM_EQUIPMENT.map((item: EquipmentFeature, index: number) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
              >
                {/* Visual Block */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`lg:col-span-6 overflow-hidden rounded-lg relative border border-white/5 shadow-2xl ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-sm border border-gold/30 font-mono text-[10px] font-bold text-gold tracking-widest uppercase">
                      {item.badge}
                    </span>
                  </div>

                  <div className="aspect-video lg:aspect-[4/3] w-full overflow-hidden group">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent z-10"></div>
                  </div>
                </motion.div>

                {/* Typography Block */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <h3 className="font-display font-black text-2xl sm:text-3.5xl text-white mb-4 tracking-tight leading-tight">
                    {item.title}
                  </h3>

                  <p className="font-sans text-[#BDBDBD] text-sm sm:text-base font-light leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {item.benefits.map((benefit: string, bIdx: number) => {
                      return (
                        <div key={bIdx} className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-gold stroke-[3]" />
                          </div>
                          <span className="font-sans text-xs sm:text-sm text-gray-200">
                            {benefit}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
