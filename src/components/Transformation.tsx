import { useState, useRef, useEffect, ChangeEvent } from "react";
import { TRANSFORMATIONS, TransformationItem } from "../data";
import { ChevronLeft, ChevronRight, Scale, Sparkles, TrendingDown, Weight, Upload, Trash2, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getUserImage, saveUserImage, deleteUserImage } from "../utils/db";

// Individual Slider component to manage its own interactive drag coordinates
function BeforeAfterSlider({ item }: { item: TransformationItem }) {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0-100
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // States to hold the custom uploaded images from IndexedDB
  const [customBefore, setCustomBefore] = useState<string | null>(null);
  const [customAfter, setCustomAfter] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Load custom images from IndexedDB when item ID changes
  useEffect(() => {
    let active = true;
    async function loadCustomImages() {
      const beforeKey = `custom_before_${item.id}`;
      const afterKey = `custom_after_${item.id}`;
      const [beforeData, afterData] = await Promise.all([
        getUserImage(beforeKey),
        getUserImage(afterKey),
      ]);
      if (active) {
        setCustomBefore(beforeData);
        setCustomAfter(afterData);
      }
    }
    loadCustomImages();
    return () => {
      active = false;
    };
  }, [item.id]);

  // Handle move logic
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX);
    };

    const onMouseUp = () => {
      setIsDragging(false);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX);
      }
    };

    const onTouchEnd = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [isDragging]);

  const startDragging = (clientX: number) => {
    setIsDragging(true);
    handleMove(clientX);
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>, type: "before" | "after") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        const key = `custom_${type}_${item.id}`;
        await saveUserImage(key, base64);
        if (type === "before") {
          setCustomBefore(base64);
        } else {
          setCustomAfter(base64);
        }
      }
      setIsUploading(false);
    };
    reader.onerror = () => {
      setIsUploading(false);
      console.error("Error loading file content");
    };
    reader.readAsDataURL(file);
  };

  const handleReset = async () => {
    const beforeKey = `custom_before_${item.id}`;
    const afterKey = `custom_after_${item.id}`;
    await Promise.all([
      deleteUserImage(beforeKey),
      deleteUserImage(afterKey)
    ]);
    setCustomBefore(null);
    setCustomAfter(null);
    setSaveStatus({ type: null, message: "" });
  };

  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

  const handleSaveAsDefault = async () => {
    setIsSaving(true);
    setSaveStatus({ type: null, message: "" });
    try {
      const res = await fetch("/api/save-defaults", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          beforeImage: customBefore || item.beforeImage,
          afterImage: customAfter || item.afterImage,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSaveStatus({
          type: "success",
          message: "Saved natively! The uploaded photos are now hardcoded as the permanent global default for Rohan Patil on this server."
        });
      } else {
        setSaveStatus({
          type: "error",
          message: "Failed to save: " + (data.error || "Unknown server error")
        });
      }
    } catch (err: any) {
      console.error(err);
      setSaveStatus({
        type: "error",
        message: "Failed to connect to backend server: " + err.message
      });
    } finally {
      setIsSaving(false);
    }
  };

  const beforeSrc = customBefore || item.beforeImage;
  const afterSrc = customAfter || item.afterImage;

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-center">
      {/* Slider Widget Panel */}
      <div className="lg:col-span-7 w-full">
        <div
          ref={containerRef}
          onMouseDown={(e) => startDragging(e.clientX)}
          onTouchStart={(e) => startDragging(e.touches[0].clientX)}
          className="relative w-full aspect-square sm:aspect-[4/3] rounded-lg overflow-hidden cursor-ew-resize border border-white/10 select-none shadow-2xl bg-dark-secondary"
        >
          {/* AFTER Image (Always rendered in the background, fully visible on the right of the handle) */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={afterSrc}
              alt="Resulting fit state"
              className="w-full h-full object-cover select-none pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Label - AFTER is on the right side */}
            <div className="absolute bottom-4 right-4 bg-gold px-4 py-1.5 rounded-sm text-[10px] font-mono font-bold tracking-widest text-black uppercase select-none z-10">
              AFTER
            </div>
          </div>

          {/* BEFORE Image (Clipped layer rendered in the foreground, only visible on the left of the handle) */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none"
            style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
          >
            <img
              src={beforeSrc}
              alt="State before preparation"
              className="w-full h-full object-cover select-none pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Label - BEFORE is on the left side */}
            <div className="absolute bottom-4 left-4 bg-black/85 px-4 py-1.5 rounded-sm border border-white/10 text-[10px] font-mono font-bold tracking-widest text-white uppercase select-none z-10">
              BEFORE
            </div>
          </div>

          {/* Active Split Handle Bar */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-gold cursor-ew-resize z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#050505] border border-gold shadow-lg flex items-center justify-center">
              <Scale className="w-4 h-4 text-gold shrink-0 animate-pulse" />
            </div>
          </div>
        </div>
        <p className="text-center font-mono text-[10px] sm:text-xs text-gray-500 mt-4 tracking-wider uppercase">
          ← DRAG HANDLE TO REVEAL TRANSFORMATION →
        </p>

        {/* Dynamic Client Image Personalization Panel */}
        <div id={`personalization-panel-${item.id}`} className="mt-8 bg-[#181818] border border-white/5 rounded-lg p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4.5 h-4.5 text-gold" />
            <h4 className="font-display font-black text-xs sm:text-sm text-white uppercase tracking-widest">
              Instant Transformation Uploader
            </h4>
          </div>
          <p className="font-sans text-[11px] sm:text-xs text-[#BDBDBD] mb-4 leading-relaxed font-light">
            Do you want to apply Rohan's real physical transformation photos? Simply drag-and-drop or upload them below to experience the high-contrast sliding visual comparison in real-time.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Before Upload Slot */}
            <div className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-md p-5 text-center bg-white/[0.01] transition-all duration-250 ${customBefore ? 'border-green-500/30' : 'border-white/10 hover:border-gold/50'}`}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "before")}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                aria-label={`Upload Before Photo for ${item.name}`}
              />
              <Upload className={`w-5 h-5 mb-2 transition-colors ${customBefore ? 'text-green-500' : 'text-gray-500 group-hover:text-gold'}`} />
              <span className="font-mono text-[10px] text-white font-bold uppercase tracking-wider block mb-1">
                Before Photo Slot
              </span>
              <span className="text-[10px] text-gray-500 block">
                {customBefore ? "✓ Saved successfully" : "Click / Drag Image"}
              </span>
            </div>

            {/* After Upload Slot */}
            <div className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-md p-5 text-center bg-white/[0.01] transition-all duration-250 ${customAfter ? 'border-green-500/30' : 'border-white/10 hover:border-gold/50'}`}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "after")}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                aria-label={`Upload After Photo for ${item.name}`}
              />
              <Upload className={`w-5 h-5 mb-2 transition-colors ${customAfter ? 'text-green-500' : 'text-gray-500 group-hover:text-gold'}`} />
              <span className="font-mono text-[10px] text-white font-bold uppercase tracking-wider block mb-1">
                After Photo Slot
              </span>
              <span className="text-[10px] text-gray-500 block">
                {customAfter ? "✓ Saved successfully" : "Click / Drag Image"}
              </span>
            </div>
          </div>

          {(customBefore || customAfter) && (
            <div className="flex flex-col gap-4 mt-4 border-t border-white/5 pt-4">
              {item.id === "trans_2" && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-2 bg-gold/5 border border-gold/10 p-3 rounded-md">
                    <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span className="font-sans text-[11px] text-[#BDBDBD] leading-relaxed">
                      <strong>Admin Action:</strong> Because you uploaded your actual images for <strong>Rohan Patil's Transformation</strong>, you can lock them in natively as the permanent global default in the codebase! This means every visitor will see these images instantly when visiting this website, without needing to upload anything.
                    </span>
                  </div>

                  {saveStatus.type && (
                    <div className={`p-3 rounded-md border text-[11px] font-sans ${
                      saveStatus.type === "success" 
                        ? "bg-green-500/10 border-green-500/35 text-green-400" 
                        : "bg-red-500/10 border-red-500/35 text-red-400"
                    }`}>
                      {saveStatus.message}
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleSaveAsDefault}
                      disabled={isSaving}
                      className="flex items-center gap-1.5 px-4 py-2 bg-gold text-black hover:bg-gold/90 border border-gold rounded-sm font-mono text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isSaving ? "Saving..." : "Lock Natively as Global Default"}
                    </button>
                    
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-1.5 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 rounded-sm font-mono text-[9px] text-red-400 font-bold uppercase tracking-widest transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Reset to System Default
                    </button>
                  </div>
                </div>
              )}

              {item.id !== "trans_2" && (
                <div className="flex justify-end">
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 rounded-sm font-mono text-[9px] text-red-400 font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Reset Slide to Default
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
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
