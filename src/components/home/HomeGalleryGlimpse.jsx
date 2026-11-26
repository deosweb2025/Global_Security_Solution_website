import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ImageLightboxModal from "../common/ImageLightboxModal";
import { ZoomIn, ArrowRight, Camera, ShieldCheck } from "lucide-react";
import pic11 from "../../assets/images/pic11.jpeg";

export default function HomeGalleryGlimpse() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const previewItems = siteData.gallery.slice(0, 6);

  const openLightbox = (index) => {
    setCurrentIdx(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-b from-[#1c2732] to-[#18222b] border-t border-[#6ea0ac]/20">
      {/* Ambient background lighting & security pattern */}
      <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] sm:w-[1100px] h-[450px] bg-[#6ea0ac]/10 rounded-full blur-[170px] pointer-events-none -z-10"></div>
      <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <Container className="relative z-10">
        <SectionHeading
          badge="Live Visual Evidence"
          title={
            <>
              <span className="luxury-title-gradient">On-Ground Operations </span>
              <span className="luxury-gold-shimmer">Gallery</span>
            </>
          }
          subtitle="Explore authentic photographs of our personnel in active service across Kolkata landmarks, hospitals & medical centers, and VIP events. Click any photo to inspect in full screen."
        />

        {/* Gallery Grid - Full Bleed Luxury Photographic Cards with Zero Letterboxing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {previewItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer border border-[#6ea0ac]/35 hover:border-amber-400/60 shadow-[0_15px_35px_rgba(0,0,0,0.65)] hover:shadow-[0_25px_60px_rgba(110,160,172,0.25)] bg-slate-950 aspect-[4/3] sm:aspect-[16/11] flex flex-col justify-end transition-all duration-500 hover:-translate-y-2"
            >
              {/* Animated top shimmer border */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#6ea0ac]/40 to-transparent group-hover:via-amber-400/90 transition-all duration-500 z-30"></div>

              {/* Full Bleed Photographic Image with Focal Calibration */}
              <img
                src={item.image}
                alt={item.title}
                style={{
                  objectPosition: item.image === pic11 ? "center top" : "center center",
                }}
                className="absolute inset-0 w-full h-full object-cover img-enhanced group-hover:scale-108 transition-transform duration-700 ease-out brightness-95 group-hover:brightness-105"
              />

              {/* Ambient dual gradients for cinematic depth & contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent pointer-events-none z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-transparent pointer-events-none z-10"></div>

              {/* Top-Right Category Pill with Pulsing Status Indicator */}
              <div className="absolute top-3.5 right-3.5 z-20">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-slate-950/85 text-amber-400 border border-amber-400/40 backdrop-blur-md shadow-[0_4px_15px_rgba(0,0,0,0.7)] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                  {item.category}
                </span>
              </div>

              {/* Top-Left Verification Badge */}
              <div className="absolute top-3.5 left-3.5 z-20">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-slate-950/80 text-[#8bc0ce] border border-[#6ea0ac]/40 backdrop-blur-md flex items-center gap-1.5 shadow-md">
                  <ShieldCheck className="w-3 h-3 text-amber-400" />
                  <span>Field Documented</span>
                </span>
              </div>

              {/* Center Magnifying Glass on Hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                <div className="p-4 rounded-2xl bg-amber-500/95 text-slate-950 shadow-[0_0_30px_rgba(245,158,11,0.6)] backdrop-blur-md transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="w-6 h-6 stroke-[2.5]" />
                </div>
              </div>

              {/* Bottom Information Panel */}
              <div className="relative z-20 p-5 sm:p-6">
                <h3
                  className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors drop-shadow-md tracking-tight leading-snug mb-1 line-clamp-1"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-white/15">
                  <span className="text-[11px] text-slate-300 font-light truncate max-w-[65%]">
                    {item.description}
                  </span>
                  <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link to Full Gallery Page */}
        <div className="text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-[0_6px_30px_rgba(245,158,11,0.35)] transition-all active:scale-95 border border-amber-300/60 group"
          >
            <Camera className="w-4 h-4" />
            <span>Open Complete 15-Photo Gallery With Box View</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Container>

      {/* Lightbox Modal */}
      <ImageLightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={previewItems}
        currentIndex={currentIdx}
        onNavigate={(newIdx) => setCurrentIdx(newIdx)}
      />
    </section>
  );
}
