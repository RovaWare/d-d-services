import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { GALLERY_SERIES, type GallerySeries } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTO_SCROLL_PX_PER_SEC = 52;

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
  const prefersReduced = useReducedMotion();
  const [activeSeries, setActiveSeries] = useState<FilterCode>("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(!prefersReduced);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const posRef = useRef<number>(0);
  const maxDistRef = useRef<number>(0);
  const autoDirRef = useRef<1 | -1>(1);
  const pauseUntilRef = useRef<number>(0);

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

  const visiblePlateCount = useMemo(
    () => visibleSeries.reduce((acc, s) => acc + s.plates.length, 0),
    [visibleSeries]
  );

  const applyTransform = (nextPos: number) => {
    const maxDist = maxDistRef.current;
    const clamped = Math.max(0, Math.min(maxDist, nextPos));
    posRef.current = clamped;

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-clamped}px, 0, 0)`;
    }
    if (progressBarRef.current) {
      const ratio = maxDist > 0 ? clamped / maxDist : 0;
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, ratio)})`;
    }
  };

  // Observe visibility so auto-scroll runs only when on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Measure horizontal track width whenever filtered series or viewport changes
  useLayoutEffect(() => {
    posRef.current = 0;
    autoDirRef.current = 1;

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      maxDistRef.current = Math.max(0, track.scrollWidth - viewport.clientWidth);
      applyTransform(posRef.current);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeSeries]);

  // Smooth continuous left-to-right auto-scroll (no GSAP pin-spacer or empty space)
  useEffect(() => {
    if (prefersReduced || !isAutoPlaying || !isInView || isHovered || lightboxIndex !== null) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const maxDist = maxDistRef.current;
      if (maxDist > 24 && now >= pauseUntilRef.current) {
        let next = posRef.current + autoDirRef.current * AUTO_SCROLL_PX_PER_SEC * dt;
        if (next >= maxDist) {
          next = maxDist;
          autoDirRef.current = -1;
          pauseUntilRef.current = now + 900;
        } else if (next <= 0) {
          next = 0;
          autoDirRef.current = 1;
          pauseUntilRef.current = now + 900;
        }
        applyTransform(next);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, isAutoPlaying, isInView, isHovered, lightboxIndex]);

  // Allow horizontal trackpad wheel swipes directly on the gallery track
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || prefersReduced) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        pauseUntilRef.current = performance.now() + 1200;
        applyTransform(posRef.current + e.deltaX);
      }
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [prefersReduced]);

  const stepHorizontal = (direction: -1 | 1) => {
    if (prefersReduced && viewportRef.current) {
      viewportRef.current.scrollBy({ left: direction * 420, behavior: "smooth" });
      return;
    }

    const start = posRef.current;
    const maxDist = maxDistRef.current;
    const target = Math.max(0, Math.min(maxDist, start + direction * 420));
    pauseUntilRef.current = performance.now() + 1400;

    const anim = { val: start };
    gsap.to(anim, {
      val: target,
      duration: 0.55,
      ease: "power3.out",
      onUpdate: () => applyTransform(anim.val),
    });
  };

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
      ref={sectionRef}
      className="relative bg-[#0D1E3B] text-[#F7F7F4] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 arch-grid-dark opacity-45" />

      {/* Top Header + Series Filter Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <SectionHeading
            index="05"
            eyebrow="Project Gallery"
            title={"Visual Archive.\nCraft Across Every Stage."}
            theme="dark"
          />
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#D7A94B] self-start lg:self-end">
            {String(visibleSeries.length).padStart(2, "0")} Series · {String(visiblePlateCount).padStart(2, "0")} Plates
          </p>
        </div>

        {/* Series Switcher Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by project series"
          className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-4 border-b border-white/12"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeSeries === "ALL"}
            onClick={() => setActiveSeries("ALL")}
            className={`shrink-0 px-3.5 py-1.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase border transition-colors ${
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
                className={`shrink-0 px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.14em] uppercase border transition-colors ${
                  isActive
                    ? "bg-[#E66B13] border-[#E66B13] text-white"
                    : "border-white/15 text-white/68 hover:border-white/40 hover:text-white"
                }`}
              >
                <span
                  className="font-mono text-[#D7A94B] mr-1.5"
                  style={isActive ? { color: "#fff" } : undefined}
                >
                  {series.code}.
                </span>
                {series.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Auto-Scrolling Track */}
      <div
        ref={viewportRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative z-10 w-full py-8 sm:py-10 ${
          prefersReduced ? "overflow-x-auto no-scrollbar" : "overflow-hidden"
        }`}
      >
        <div
          ref={trackRef}
          className="flex items-stretch gap-5 sm:gap-7 pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))] pr-10 sm:pr-16 w-max will-change-transform"
        >
          {visibleSeries.map((series) => (
            <React.Fragment key={series.id}>
              {/* Series Architectural Title Card */}
              <div
                id={series.id}
                className="w-[76vw] sm:w-[320px] lg:w-[340px] shrink-0 bg-[#0A1830] border border-[#D7A94B]/30 border-l-2 border-l-[#E66B13] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 border border-[#D7A94B]/60 font-mono text-[11px] font-medium text-[#D7A94B]">
                      {series.code}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
                      {String(series.plates.length).padStart(2, "0")} Plates
                    </span>
                  </div>

                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13]">
                    {series.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-[1.85rem] sm:text-[2.15rem] font-medium leading-[1.1] text-[#F7F7F4]">
                    {series.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-white/65">
                    {series.overview}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-[11.5px] text-white/75">
                  {series.location && (
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#D7A94B] shrink-0" />
                      <span>{series.location}</span>
                    </p>
                  )}
                  {series.architect && (
                    <p className="flex items-center gap-2">
                      <Compass className="w-3.5 h-3.5 text-[#E66B13] shrink-0" />
                      <span>Arch. {series.architect}</span>
                    </p>
                  )}
                  {series.footer && (
                    <p className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#E6C67C] pt-1">
                      {series.footer}
                    </p>
                  )}
                </div>
              </div>

              {/* Horizontal Photo Plates for this Series */}
              {series.plates.map((plate, pIdx) => (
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
                  className="group relative w-[80vw] sm:w-[380px] lg:w-[430px] shrink-0 bg-[#0A1830] border border-white/10 overflow-hidden cursor-pointer flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E66B13]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={plate.image}
                      alt={plate.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1830]/85 via-[#0A1830]/15 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                    <span className="absolute top-3.5 left-3.5 font-mono text-[10px] tracking-[0.18em] text-[#D7A94B] bg-[#0A1830]/78 border border-white/10 px-2 py-0.5">
                      {series.code}.{String(pIdx + 1).padStart(2, "0")}
                    </span>

                    <span className="absolute top-3.5 right-3.5 w-8 h-8 bg-[#0A1830]/80 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-[#E66B13] group-hover:text-[#E66B13]">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <figcaption className="p-4 sm:p-5 border-t border-white/10 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#F7F7F4] group-hover:text-[#D7A94B] transition-colors">
                        {plate.label}
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/62 line-clamp-2">
                        {plate.caption}
                      </p>
                    </div>
                    <p className="mt-3 font-mono text-[9.5px] tracking-[0.16em] uppercase text-white/40 group-hover:text-[#E66B13] transition-colors">
                      Click to inspect plate
                    </p>
                  </figcaption>
                </figure>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Bottom Progress Rail & Auto-Scroll Controls */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative h-[2px] w-full bg-white/15 mb-4 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full origin-left will-change-transform"
            style={{
              transform: "scaleX(0.05)",
              background: "linear-gradient(90deg, #E66B13 0%, #D7A94B 100%)",
            }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/55 inline-flex items-center gap-2">
            <span>
              {isAutoPlaying && !prefersReduced
                ? "Auto-gliding left to right · Hover or use arrows to control"
                : "Use arrows or swipe to glide across archive"}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E66B13]" />
          </p>

          <div className="flex items-center gap-2">
            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? "Pause auto-scroll" : "Resume auto-scroll"}
                className={`h-9 px-3 border font-mono text-[10px] tracking-[0.16em] uppercase inline-flex items-center gap-1.5 transition-colors ${
                  isAutoPlaying
                    ? "border-[#E66B13]/80 bg-[#E66B13]/15 text-[#F7F7F4] hover:bg-[#E66B13]/25"
                    : "border-white/20 text-white/75 hover:border-[#E66B13] hover:text-[#E66B13]"
                }`}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3 h-3 text-[#E66B13]" />
                    <span>Auto</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-[#E66B13]" />
                    <span>Auto</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => stepHorizontal(-1)}
              aria-label="Scroll gallery left"
              className="w-9 h-9 border border-white/20 text-white/80 flex items-center justify-center hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepHorizontal(1)}
              aria-label="Scroll gallery right"
              className="w-9 h-9 border border-white/20 text-white/80 flex items-center justify-center hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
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
