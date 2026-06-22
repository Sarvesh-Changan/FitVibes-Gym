import { MEMBERSHIP_PLANS, MembershipPlan } from "../data";
import { Check, ShieldAlert, Sparkles, Flame } from "lucide-react";
import { motion } from "motion/react";

interface MembershipProps {
  onSelectPlan: (planId: string) => void;
}

export default function Membership({ onSelectPlan }: MembershipProps) {
  const handleSelect = (plan: MembershipPlan) => {
    // Scroll to contact form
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
    // Set selected plan state in parent app
    onSelectPlan(plan.duration);
  };

  return (
    <section id="membership" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Visual glowing blobs */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-gold/3 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase"
          >
            <span className="h-[1px] w-8 bg-[#FFD400]"></span>
            MEMBERSHIP PLANS
            <span className="h-[1px] w-8 bg-[#FFD400]"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-6"
          >
            Choose Your <span className="text-gold">Membership Plan</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-[#BDBDBD] font-light leading-relaxed"
          >
            Invest in yourself. FitVibes offers tiered subscriptions tailored to your personal physical targets. No hidden sign-up premiums, just raw physical returns.
          </motion.p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MEMBERSHIP_PLANS.map((plan: MembershipPlan) => {
            const isPT = plan.trainerIncluded;
            const isGoldBorder = isPT; // Elite PT highlights using beautiful gold border
            const isPopular = plan.popular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`relative rounded-lg p-8 flex flex-col justify-between transition-all duration-300 ${
                  isGoldBorder
                    ? "bg-[#111111]/90 backdrop-blur-md border-2 border-gold shadow-2xl shadow-gold/15"
                    : isPopular
                    ? "bg-[#111111]/80 backdrop-blur-md border border-gold/30 shadow-xl"
                    : "bg-[#111111]/60 backdrop-blur-md border border-white/5"
                }`}
              >
                {/* Popular or Specialty Badges */}
                {isPopular && (
                  <div className="absolute -top-3 left-6 px-3 py-1 bg-gold text-black text-[10px] font-bold tracking-tighter rounded-sm">
                    MOST POPULAR
                  </div>
                )}

                {isGoldBorder && (
                  <div className="absolute -top-3 left-6 px-3 py-1 bg-black border border-gold text-gold text-[10px] font-bold tracking-tighter rounded-sm">
                    ELITE PT PROTOCOL
                  </div>
                )}

                {/* Plan Core Identity */}
                <div className="pt-2">
                  <div className="text-gray-400 font-mono text-[9px] uppercase tracking-[3px] mb-2 font-bold">
                    {isPT ? "ELITE PROTOCOL" : "UNLIMITED PROGRESSION"}
                  </div>

                  <h3 className="font-display font-black text-2xl text-white mb-2">
                    {plan.duration}
                  </h3>

                  {/* Pricing Box */}
                  <div className="flex items-baseline gap-1.5 mb-6">
                    <span className="font-display font-black text-4xl text-white tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-gray-400 font-sans text-xs">/ package</span>
                  </div>

                  <hr className="border-white/5 mb-6" />

                  {/* Features Checklist */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feat: string, idx: number) => {
                      const isFreePtInfo = feat.includes("FREE Personal Training") || feat.includes("Priority");
                      return (
                        <li key={idx} className="flex items-start gap-2.5">
                          <div className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${isFreePtInfo ? "bg-gold" : "bg-[#BDBDBD]"}`}></div>
                          <span className={`font-sans text-xs sm:text-sm leading-tight ${isFreePtInfo ? "text-white font-bold" : "text-[#BDBDBD] font-light"}`}>
                            {feat}
                          </span>
                        </li>
                      );
                    })}
                    {!plan.trainerIncluded && (
                      <li className="flex items-start gap-2.5 opacity-55">
                        <div className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 bg-gray-600"></div>
                        <span className="font-sans text-xs text-gray-500 font-light leading-tight">
                          No dedicated Personal Trainer
                        </span>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Join CTA */}
                <div>
                  <button
                    onClick={() => handleSelect(plan)}
                    className={`w-full py-3 rounded-sm font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 ${
                      isGoldBorder || isPopular
                        ? "bg-gold text-black hover:opacity-95 shadow-[0_0_15px_rgba(255,212,0,0.2)]"
                        : "bg-white/5 border border-white/20 text-white hover:border-gold hover:bg-gold/5"
                    }`}
                  >
                    SELECT PLAN
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
