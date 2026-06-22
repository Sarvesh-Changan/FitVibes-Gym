import { useState, useRef, useEffect } from "react";
import { TRANSFORMATIONS, TransformationItem } from "../data";
import { ChevronLeft, ChevronRight, Scale, Sparkles, TrendingDown, Weight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Individual Slider component to manage its own interactive drag coordinates
function BeforeAfterSlider({ item }: { item: TransformationItem }) {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0-100
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDraggingRef.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDraggingRef.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    document.removeEventListener("touchmove", handleTouchMove);
    document.removeEventListener("touchend", handleTouchEnd);
  };

  const startDragging = (clientX: number, isTouch: boolean) => {
    isDraggingRef.current = true;
    if (isTouch) {
      document.addEventListener("touchmove", handleTouchMove, { passive: true });
      document.addEventListener("touchend", handleTouchEnd);
    } else {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    handleMove(clientX);
  };

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-center">
      {/* Slider Widget Panel */}
      <div className="lg:col-span-7 w-full">
        <div
          ref={containerRef}
          onMouseDown={(e) => startDragging(e.clientX, false)}
          onTouchStart={(e) => startDragging(e.touches[0].clientX, true)}
          className="relative w-full aspect-square sm:aspect-[4/3] rounded-lg overflow-hidden cursor-ew-resize border border-white/10 select-none shadow-2xl bg-dark-secondary"
        >
          {/* BEFORE: base layer */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={item.beforeImage}
              alt="State before preparation"
              className="w-full h-full object-cover select-none pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Label */}
            <div className="absolute bottom-4 left-4 bg-black/85 px-4 py-1.5 rounded-sm border border-white/10 text-[10px] font-mono font-bold tracking-widest text-white uppercase select-none z-10">
              BEFORE
            </div>
          </div>

          {/* AFTER: clip/reveal layer */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img
              src={item.afterImage}
              alt="Resulting fit state"
              className="absolute inset-0 w-full h-full object-cover max-w-none select-none pointer-events-none"
              style={{ width: containerRef.current?.getBoundingClientRect().width }}
              referrerPolicy="no-referrer"
            />
            {/* Label */}
            <div className="absolute bottom-4 right-4 bg-gold px-4 py-1.5 rounded-sm text-[10px] font-mono font-bold tracking-widest text-black uppercase select-none z-10">
              AFTER
            </div>
          </div>

          {/* Active Split Handle Bar */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-gold cursor-ew-resize z-20"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#050505] border border-gold shadow-lg flex items-center justify-center pointer-events-none">
              <Scale className="w-4 h-4 text-gold shrink-0" />
            </div>
          </div>
        </div>
        <p className="text-center font-mono text-[10px] sm:text-xs text-gray-500 mt-4 tracking-wider uppercase">
          ← DRAG HANDLE TO REVEAL TRANSFORMATION →
        </p>
      </div>

      {/* Structured Stats Description Panel */}
      <div className="lg:col-span-5 w-full flex flex-col justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/5 border border-gold/15 rounded-sm self-start mb-4">
          <TrendingDown className="w-3.5 h-3.5 text-gold" />
          <span className="font-mono text-[10px] text-gold font-bold uppercase tracking-wider">
            {item.goalAchieved}
          </span>
        </div>

        <h3 className="font-display font-black text-2xl sm:text-4xl text-white mb-2 leading-tight">
          {item.name}
        </h3>
        
        <p className="font-sans text-xs sm:text-sm text-[#BDBDBD] font-light leading-relaxed mb-6">
          Real results achieved through customized FitVibes programming, dedicated dietary calibration, and consistent use of our high-quality biomechanical machines.
        </p>

        {/* Highlight Data Sheets */}
        <div className="grid grid-cols-3 gap-4 border-t border-b border-white/5 py-6 mb-4">
          <div>
            <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mb-1">DURATION</div>
            <div className="font-display font-black text-white text-lg sm:text-2xl">{item.duration}</div>
          </div>
          <div>
            <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mb-1">BEFORE</div>
            <div className="font-display font-black text-red-500 text-lg sm:text-2xl">{item.weightBefore}</div>
          </div>
          <div>
            <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mb-1">AFTER</div>
            <div className="font-display font-black text-green-500 text-lg sm:text-2xl">{item.weightAfter}</div>
          </div>
        </div>

        {/* Mini Quote */}
        <div className="bg-white/5 border border-white/5 p-4 rounded-sm">
          <p className="font-sans text-xs text-[#BDBDBD] font-light italic">
            "Shedding weight was always a hard goal. At FitVibes, the trainer worked out an exact macronutrient guide and the BodyShape movements made it painless to recover. Highly recommend!"
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Transformation() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const triggerNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TRANSFORMATIONS.length);
  };

  const triggerPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  };

  return (
    <section id="transformations" className="py-24 bg-dark-secondary relative overflow-hidden">
      {/* Visual glowing meshes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/3 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase">
              <span className="h-[1px] w-8 bg-gold"></span>
              PROOF OF RECRUITMENT
            </div>

            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
              Before & After <span className="text-gold">Transformations</span>
            </h2>
            
            <p className="font-sans text-base text-[#BDBDBD] font-light leading-relaxed mt-4">
              Do not guess. Track absolute physical outputs. See the incredible physical evolutions achieved by our valued local athletes inside Thane.
            </p>
          </div>

          {/* Quick Slider Selector Buttons (Header-aligned) */}
          <div className="flex items-center gap-3">
            <button
              onClick={triggerPrev}
              className="p-3 rounded-sm bg-[#111111]/80 border border-white/5 hover:border-gold hover:text-black hover:bg-gold text-white transition-all duration-200"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={triggerNext}
              className="p-3 rounded-sm bg-[#111111]/80 border border-white/5 hover:border-gold hover:text-black hover:bg-gold text-white transition-all duration-200"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Transformations Showcase Slider with Framer Motion AnimatePresence */}
        <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-lg p-6 sm:p-10 shadow-2xl relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={TRANSFORMATIONS[currentIndex].id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <BeforeAfterSlider item={TRANSFORMATIONS[currentIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
