import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import { GALLERY_SERIES, type GallerySeries } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FilterCode = "ALL" | GallerySeries["code"];

interface FlatPlate {
  seriesCode: string;
  seriesTitle: string;
  seriesSubtitle: string;
  location?: string;
  architect?: string;
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export const GallerySection: React.FC = () => {
  const [activeSeries, setActiveSeries] = useState<FilterCode>("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleSeries = useMemo(() => {
    if (activeSeries === "ALL") return GALLERY_SERIES;
    return GALLERY_SERIES.filter((s) => s.code === activeSeries);
  }, [activeSeries]);

  const flatPlates = useMemo<FlatPlate[]>(() => {
    return GALLERY_SERIES.flatMap((series) =>
      series.plates.map((plate) => ({
        seriesCode: series.code,
        seriesTitle: series.title,
        seriesSubtitle: series.subtitle,
        location: series.location,
        architect: series.architect,
        id: plate.id,
        label: plate.label,
        caption: plate.caption,
        image: plate.image,
        alt: plate.alt,
      }))
    );
  }, []);

  const openPlate = (plateId: string) => {
    const idx = flatPlates.findIndex((p) => p.id === plateId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % flatPlates.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + flatPlates.length) % flatPlates.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, flatPlates.length]);

  const currentPlate = lightboxIndex !== null ? flatPlates[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#0D1E3B] text-[#F7F7F4] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 arch-grid-dark opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeading
            index="06"
            eyebrow="Project Gallery"
            title={"Visual Archive.\nCraft Across Every Stage."}
            subtitle="Curated architectural and civil-execution plates organized across six dedicated project series—from finished luxury facades to stage-wise STP concreting."
            theme="dark"
          />
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#D7A94B] self-start lg:self-end">
            06 Series · {flatPlates.length} Plates
          </p>
        </div>

        {/* Series Switcher Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by project series"
          className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-4 mb-14 border-b border-white/12"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeSeries === "ALL"}
            onClick={() => setActiveSeries("ALL")}
            className={`shrink-0 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase border transition-colors ${
              activeSeries === "ALL"
                ? "bg-[#E66B13] border-[#E66B13] text-white"
                : "border-white/15 text-white/68 hover:border-white/40 hover:text-white"
            }`}
          >
            All Series
          </button>
          {GALLERY_SERIES.map((series) => {
            const isActive = activeSeries === series.code;
            return (
              <button
                key={series.code}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveSeries(series.code)}
                className={`shrink-0 px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase border transition-colors ${
                  isActive
                    ? "bg-[#E66B13] border-[#E66B13] text-white"
                    : "border-white/15 text-white/68 hover:border-white/40 hover:text-white"
                }`}
              >
                <span className="font-mono text-[#D7A94B] mr-1.5" style={isActive ? { color: "#fff" } : undefined}>
                  {series.code}.
                </span>
                {series.title}
              </button>
            );
          })}
        </div>

        {/* Dedicated Visual Series Sections */}
        <div className="space-y-20 lg:space-y-24">
          <AnimatePresence mode="popLayout">
            {visibleSeries.map((series) => {
              const plateCount = series.plates.length;
              const gridCols =
                plateCount === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : plateCount === 5
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-6"
                  : "grid-cols-1 md:grid-cols-3";

              return (
                <motion.div
                  key={series.id}
                  id={series.id}
                  layout
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.65, ease: EASE }}
                >
                  {/* Series Header */}
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-7 border-b border-white/12">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="inline-flex items-center justify-center w-7 h-7 border border-[#D7A94B]/60 font-mono text-[11px] font-medium text-[#D7A94B]">
                          {series.code}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13]">
                          {series.subtitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-[2rem] sm:text-[2.5rem] font-medium leading-[1.1] text-[#F7F7F4]">
                        {series.title}
                      </h3>
                      <p className="mt-2 text-[14px] text-white/65 max-w-2xl">
                        {series.overview}
                      </p>
                      {series.footer && (
                        <p className="mt-3 inline-flex items-center gap-2 bg-[#102448] border border-[#D7A94B]/30 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#E6C67C]">
                          {series.footer}
                        </p>
                      )}
                    </div>

                    {(series.location || series.architect) && (
                      <div className="flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-6 lg:gap-1.5 text-[12px] text-white/75 lg:text-right">
                        {series.location && (
                          <span className="inline-flex items-center lg:justify-end gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#D7A94B] shrink-0" />
                            {series.location}
                          </span>
                        )}
                        {series.architect && (
                          <span className="inline-flex items-center lg:justify-end gap-2">
                            <Compass className="w-3.5 h-3.5 text-[#E66B13] shrink-0" />
                            Architect: {series.architect}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Plates Grid */}
                  <div className={`grid ${gridCols} gap-5 lg:gap-6`}>
                    {series.plates.map((plate, pIdx) => {
                      // Special balanced layout for 5-plate STP series (top row 3, bottom row 2 wide)
                      const stpSpan =
                        plateCount === 5
                          ? pIdx < 3
                            ? "lg:col-span-2"
                            : "lg:col-span-3"
                          : "";

                      return (
                        <figure
                          key={plate.id}
                          onClick={() => openPlate(plate.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              openPlate(plate.id);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={`Open ${series.title} — ${plate.label} in fullscreen viewer`}
                          className={`group relative ${stpSpan} bg-[#0A1830] border border-white/10 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E66B13]`}
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={plate.image}
                              alt={plate.alt}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1830]/85 via-[#0A1830]/15 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                            {/* Plate index */}
                            <span className="absolute top-3.5 left-3.5 font-mono text-[10px] tracking-[0.18em] text-[#D7A94B] bg-[#0A1830]/75 border border-white/10 px-2 py-0.5">
                              {series.code}.{String(pIdx + 1).padStart(2, "0")}
                            </span>

                            {/* Fullscreen cue */}
                            <span className="absolute top-3.5 right-3.5 w-8 h-8 bg-[#0A1830]/80 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-[#E66B13] group-hover:text-[#E66B13]">
                              <Maximize2 className="w-3.5 h-3.5" />
                            </span>
                          </div>

                          <figcaption className="p-4 sm:p-5 border-t border-white/10">
                            <p className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#F7F7F4] group-hover:text-[#D7A94B] transition-colors">
                              {plate.label}
                            </p>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-white/60">
                              {plate.caption}
                            </p>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <p className="mt-14 pt-6 border-t border-white/10 font-mono text-[10px] tracking-[0.12em] text-white/45">
          * Gallery plates recreated to match the company profile dossier (The Iconic, Bhalla&rsquo;s House, Luxury Farmhouse, PEB Structures). Original site photographs can be dropped in 1:1 via <span className="text-white/70">src/data/companyData.ts</span>.
        </p>
      </div>

      {/* Fullscreen Architectural Lightbox */}
      <AnimatePresence>
        {currentPlate && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] bg-[#060F1F]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${currentPlate.seriesTitle} — ${currentPlate.label}`}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 border-b border-white/12 pb-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#D7A94B] shrink-0">
                  SERIES {currentPlate.seriesCode}
                </span>
                <span className="h-3 w-px bg-white/25 shrink-0" />
                <span className="text-[12px] font-semibold tracking-[0.16em] uppercase text-white truncate">
                  {currentPlate.seriesTitle}
                </span>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="font-mono text-[11px] tracking-[0.16em] text-white/60 tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(flatPlates.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close fullscreen gallery"
                  className="w-10 h-10 border border-white/20 text-white flex items-center justify-center hover:bg-[#E66B13] hover:border-[#E66B13] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Center Image Stage */}
            <div className="relative flex-1 flex items-center justify-center my-4 sm:my-6 min-h-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + flatPlates.length) % flatPlates.length);
                }}
                aria-label="Previous photograph"
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 bg-[#0A1830]/80 border border-white/20 text-white flex items-center justify-center hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={currentPlate.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-5xl w-full max-h-full flex items-center justify-center px-12 sm:px-16"
              >
                <img
                  src={currentPlate.image}
                  alt={currentPlate.alt}
                  className="max-h-[68vh] w-auto max-w-full object-contain border border-white/10 shadow-2xl"
                />
              </motion.div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % flatPlates.length);
                }}
                aria-label="Next photograph"
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 bg-[#0A1830]/80 border border-white/20 text-white flex items-center justify-center hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption Footer */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="border-t border-white/12 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
            >
              <div>
                <p className="font-serif text-xl sm:text-2xl text-white">
                  {currentPlate.label}
                </p>
                <p className="text-[13px] text-white/65 mt-0.5 max-w-2xl">
                  {currentPlate.caption}
                </p>
              </div>
              {(currentPlate.location || currentPlate.architect) && (
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D7A94B] sm:text-right">
                  {currentPlate.location && <p>{currentPlate.location}</p>}
                  {currentPlate.architect && (
                    <p className="text-white/55 mt-0.5">
                      Arch. {currentPlate.architect}
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
