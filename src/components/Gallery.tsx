import React, { useState } from "react";
import { GALLERY_PHOTOS } from "../data";
import { Eye, X, ChevronLeft, ChevronRight, Camera, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Derive unique categories dynamically
  const categories = ["All", "Equipment", "Atmosphere", "BodyShape"];

  const filteredPhotos = activeFilter === "All"
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter(photo => photo.category === activeFilter);

  const openLightbox = (photoId: number) => {
    const originalIndex = GALLERY_PHOTOS.findIndex(p => p.id === photoId);
    if (originalIndex !== -1) {
      setLightboxIndex(originalIndex);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % GALLERY_PHOTOS.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Decorative gradient glowing mesh */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-gold/3 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase"
          >
            <span className="h-[1px] w-8 bg-gold"></span>
            VISUAL EXPLORATION
            <span className="h-[1px] w-8 bg-gold"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-6"
          >
            FitVibes Gym <span className="text-gold">Gallery</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-[#BDBDBD] font-light leading-relaxed"
          >
            Step inside our premium fitness sanctuary through the lens. Click on any preview to inspect our immaculate floor layout, organized stacks, and high-frequency training atmosphere.
          </motion.p>
        </div>

        {/* Filter Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2 rounded-sm font-display font-bold text-xs uppercase tracking-[0.12em] transition-all duration-300 border ${
                  isActive
                    ? "bg-gold border-gold text-black shadow-lg shadow-gold/20"
                    : "bg-transparent border-white/10 text-[#BDBDBD] hover:text-white hover:border-white/30"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry-like Layout Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => {
              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openLightbox(photo.id)}
                  className="group relative aspect-square sm:aspect-[4/3] rounded-lg overflow-hidden border border-white/5 bg-dark-secondary cursor-pointer"
                >
                  {/* Photo Overlay Zoom Container */}
                  <div className="w-full h-full overflow-hidden">
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>

                  {/* Dark mask on hover */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center z-10 p-6">
                    <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center mb-4 transform scale-75 group-hover:scale-100 transition-all duration-300 delay-75">
                      <Eye className="w-5 h-5 text-gold" />
                    </div>
                    
                    <span className="font-mono text-[9px] text-gold tracking-widest uppercase mb-1">
                      {photo.category}
                    </span>
                    
                    <h4 className="font-display font-extrabold text-sm text-white text-center tracking-tight">
                      {photo.title}
                    </h4>
                    
                    <p className="font-mono text-[10px] text-gray-400 mt-2">
                      VIEW IMAGE
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modern React Modal System Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 sm:p-10"
          >
            {/* Close trigger */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-gold hover:text-black rounded-full text-white transition-all duration-200 z-50 border border-white/10"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left selector */}
            <button
              onClick={prevImage}
              className="absolute left-4 p-3 bg-white/5 hover:bg-gold hover:text-black rounded-full text-white transition-all duration-200 z-50 border border-white/10"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Center interactive layout container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col relative z-10 rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl"
            >
              <div className="aspect-video w-full bg-black/60 relative">
                <img
                  src={GALLERY_PHOTOS[lightboxIndex].image}
                  alt={GALLERY_PHOTOS[lightboxIndex].title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Graphic Info Sheet footer */}
              <div className="bg-dark-secondary/95 p-5 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] text-gold tracking-widest uppercase font-bold">
                    {GALLERY_PHOTOS[lightboxIndex].category}
                  </span>
                  <h3 className="font-display font-black text-lg text-white mt-1">
                    {GALLERY_PHOTOS[lightboxIndex].title}
                  </h3>
                </div>
                <div className="font-mono text-xs text-gray-500">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                </div>
              </div>
            </motion.div>

            {/* Right selector */}
            <button
              onClick={nextImage}
              className="absolute right-4 p-3 bg-white/5 hover:bg-gold hover:text-black rounded-full text-white transition-all duration-200 z-50 border border-white/10"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
