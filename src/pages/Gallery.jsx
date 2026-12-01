import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import ImageLightboxModal from "../components/common/ImageLightboxModal";
import WhatsAppIcon from "../components/common/WhatsAppIcon";
import { siteData } from "../data/siteData";
import {
  ZoomIn,
  Camera,
  Phone,
  ShieldCheck,
  ArrowRight,
  Eye,
  CheckCircle2,
} from "lucide-react";
import headerGallery from "../assets/images/header_gallery.jpg";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Executive Core Sector Filter Tabs with Authentic Live Deployment Counts
  const filterTabs = [
    {
      id: "All",
      label: "All Deployments",
      filter: () => true,
    },
    {
      id: "Guarding",
      label: "Manned Guarding",
      filter: (img) => ["Guarding", "Corporate"].includes(img.category),
    },
    {
      id: "Executive",
      label: "VIP & Executive",
      filter: (img) => ["Executive", "Hotels & VIP", "Events"].includes(img.category),
    },
    {
      id: "Healthcare",
      label: "Healthcare & Ward",
      filter: (img) => img.category === "Healthcare",
    },
    {
      id: "Tactical",
      label: "Tactical & Patrol",
      filter: (img) => ["Specialized", "Patrol"].includes(img.category),
    },
    {
      id: "Training",
      label: "Training & Drills",
      filter: (img) => ["Training", "Facility"].includes(img.category),
    },
  ];

  const activeTabObj = filterTabs.find((t) => t.id === activeCategory) || filterTabs[0];
  const filteredImages = siteData.gallery.filter(activeTabObj.filter);

  const handleOpenLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main>
      <PageHeader
        badge="Ground Visual Documentation"
        title={
          <>
            <span className="luxury-title-gradient">Field Operations &amp; </span>
            <span className="luxury-gold-shimmer">Personnel Gallery</span>
          </>
        }
        subtitle="Browse our comprehensive visual archive of on-duty personnel, certified fire drills, VIP executive protection, and hospital facility attendants in Kolkata. Click any photo to inspect in high-resolution box view."
        breadcrumb={[{ name: "Gallery" }]}
        bgImage={headerGallery}
      />

      {/* Main Gallery Section - Ultra-Luxury Redesign */}
      <section className="py-24 sm:py-32 relative bg-gradient-to-b from-[#14171d] via-[#181b22] to-[#12151b] border-b border-[#dc2626]/25 overflow-hidden">
        {/* Ambient atmospheric luxury glows & tactical grid */}
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#dc2626]/45 via-amber-400/55 to-transparent pointer-events-none"></div>
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-[#dc2626]/12 rounded-full blur-[160px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none -z-10"></div>
        <div className="absolute inset-0 security-pattern opacity-15 pointer-events-none"></div>

        <Container className="relative z-10">
          <SectionHeading
            badge="Verified Photo Archive"
            title={
              <>
                <span className="luxury-title-gradient">Every Assignment, </span>
                <span className="luxury-gold-shimmer">Documented &amp; Verified</span>
              </>
            }
            subtitle="Click on any photograph below to launch our high-definition interactive box viewer with complete operational details."
          />

          {/* Luxury Executive Trust Chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-300 font-medium mb-10 -mt-4 sm:-mt-6">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-[#dc2626]/30 backdrop-blur-md">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
              {siteData.gallery.length} Authentic Field Records
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-[#dc2626]/30 backdrop-blur-md">
              <Eye className="w-3.5 h-3.5 text-[#f87171]" />
              HD Box Viewer Enabled
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-[#dc2626]/30 backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              100% Real On-Ground Deployments
            </span>
          </div>

          {/* Luxury Segmented Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mb-12 sm:mb-16 max-w-5xl mx-auto px-2">
            {filterTabs.map((tab) => {
              const count = siteData.gallery.filter(tab.filter).length;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-bold tracking-wide transition-all duration-300 cursor-pointer flex items-center gap-2 active:scale-95 ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black shadow-[0_0_20px_rgba(245,158,11,0.35)] border border-amber-300 scale-105"
                      : "bg-[#121b24]/85 text-slate-300 hover:text-white hover:bg-slate-800/90 border border-[#dc2626]/25 hover:border-amber-400/50 backdrop-blur-md shadow-md"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black transition-colors ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950"
                        : "bg-slate-900/90 text-slate-400 border border-slate-700/60"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Image Grid with Animated Luxury Borders & Box Click */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-7 sm:gap-8">
            {filteredImages.map((item, index) => (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(index)}
                className="service-card-animated-border rounded-2xl sm:rounded-3xl p-[1.5px] transition-all duration-500 hover:-translate-y-2 group shadow-2xl cursor-pointer flex flex-col"
                style={{ animationDelay: `${-index * 0.5}s` }}
              >
                <div className="w-full h-full bg-gradient-to-b from-[#14171d] via-[#111318] to-[#0c0e13] rounded-[calc(1rem-1px)] sm:rounded-[calc(1.5rem-1.5px)] overflow-hidden flex flex-col relative">
                  {/* Image Viewport Container with Ambient Backdrop */}
                  <div className="relative h-72 sm:h-80 md:h-84 overflow-hidden bg-slate-950 flex items-center justify-center">
                    {/* Ambient blurred backdrop matching each photo */}
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-125 pointer-events-none"
                    />
                    {/* Foreground complete uncropped photo */}
                    <img
                      src={item.image}
                      alt={item.alt || item.title}
                      className="relative z-10 w-full h-full object-contain p-2.5 sm:p-3 img-enhanced group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Bottom gradient fade into card body */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111318] via-[#111318]/60 to-transparent pointer-events-none z-10"></div>

                    {/* Top-Left Category Badge */}
                    <div className="absolute top-3.5 left-3.5 z-20">
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-900/90 text-amber-400 border border-amber-500/40 backdrop-blur-md shadow-md flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                        {item.category}
                      </span>
                    </div>

                    {/* Top-Right Verified Status Badge */}
                    <div className="absolute top-3.5 right-3.5 z-20">
                      <span className="px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest bg-emerald-950/85 text-emerald-400 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1 shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Verified
                      </span>
                    </div>

                    {/* Center Zoom Hover Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                      <div className="px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.5)] transform scale-90 group-hover:scale-100 transition-transform flex items-center gap-2 font-black text-xs uppercase tracking-wider border border-amber-300/80">
                        <ZoomIn className="w-4 h-4" />
                        <span>Open Box View</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body Info */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between relative z-20">
                    <div>
                      <h3
                        className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors tracking-tight line-clamp-1 mb-2"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-300 line-clamp-2 leading-relaxed font-light mb-4">
                        {item.description}
                      </p>
                    </div>

                    {/* Action Row */}
                    <div className="pt-3.5 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-[#f87171] font-semibold text-xs">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                        Ground Verified
                      </span>
                      <span className="text-xs font-bold text-amber-400 group-hover:text-amber-300 transition-colors flex items-center gap-1">
                        Enlarge Photo
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20 text-slate-400 bg-slate-900/60 rounded-3xl border border-slate-800 mt-8">
              <Camera className="w-14 h-14 mx-auto mb-3.5 text-slate-500" />
              <p className="text-base font-semibold text-slate-300">No field records in this category.</p>
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="mt-4 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* Lightbox Box Modal */}
      <ImageLightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={filteredImages}
        currentIndex={currentIndex}
        onNavigate={(newIdx) => setCurrentIndex(newIdx)}
      />

      {/* Booking Prompt Section */}
      <section className="py-20 bg-[#12141a] border-t border-slate-700/60 relative overflow-hidden">
        <div className="absolute inset-0 security-pattern opacity-10 pointer-events-none"></div>
        <Container className="text-center relative z-10">
          <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl glass-card border border-[#dc2626]/35 bg-slate-900/90 shadow-2xl">
            <h3
              className="text-2xl sm:text-3xl font-black mb-3.5"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <span className="luxury-title-gradient">Need Similar Security Personnel </span>
              <span className="luxury-gold-shimmer">Deployed at Your Site?</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-200 mb-8 font-light leading-relaxed">
              Contact our Kolkata command headquarters for immediate site reconnaissance, armed protection officers, and customized staffing plans.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:${siteData.contact.primaryPhone}`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/20 border border-amber-300/60 transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Helpline: {siteData.contact.displayPhones[0]}</span>
              </a>

              <a
                href={siteData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg shadow-emerald-500/20 border border-emerald-400/40 transition-all active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
