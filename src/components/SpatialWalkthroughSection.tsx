import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import plateExterior from "../assets/walkthrough/walkthrough-1-exterior.jpg";
import plateEntry from "../assets/walkthrough/walkthrough-2-entry.jpg";
import plateLiving from "../assets/walkthrough/walkthrough-3-living.jpg";
import plateExit from "../assets/walkthrough/walkthrough-4-exit.jpg";
import plateFloorplan from "../assets/walkthrough/walkthrough-5-floorplan.jpg";

gsap.registerPlugin(ScrollTrigger);

interface WalkthroughStage {
  code: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  zoneTag: string;
}

const WALKTHROUGH_STAGES: WalkthroughStage[] = [
  {
    code: "01",
    navLabel: "Approach",
    eyebrow: "01 / Architectural Approach",
    title: "One Line. An Entire Home.",
    subtitle:
      "From exterior travertine massing to warm interior light, every threshold is engineered along a single continuous axial flow.",
    image: plateExterior,
    alt: "Elevated dusk view of modern limestone luxury villa set on architectural blueprint grid",
    zoneTag: "EXTERIOR MASSING",
  },
  {
    code: "02",
    navLabel: "Main Entry",
    eyebrow: "02 / Grand Entry Threshold",
    title: "Your Journey Starts Here.",
    subtitle:
      "A honed stone walkway guides arrival straight through double-height bronze-framed glass doors into the sunlit foyer.",
    image: plateEntry,
    alt: "Symmetrical eye-level approach to grand double bronze-framed glass entrance doors",
    zoneTag: "MAIN ARRIVAL FOYER",
  },
  {
    code: "03",
    navLabel: "Living Spine",
    eyebrow: "03 / Double-Height Living",
    title: "Space Follows the Journey.",
    subtitle:
      "Travertine volumes and recessed linear light draw your eye seamlessly through the central pavilion toward open sky and water.",
    image: plateLiving,
    alt: "Inside the double-height living pavilion looking straight through open glass doors to the pool",
    zoneTag: "CENTRAL PAVILION",
  },
  {
    code: "04",
    navLabel: "Terrace Exit",
    eyebrow: "04 / Poolside Terrace Exit",
    title: "The View Was Designed First.",
    subtitle:
      "Pocketed glass sliders open effortlessly onto the infinity pool deck, shaded stone pergola, and twilight horizon beyond.",
    image: plateExit,
    alt: "Stepping out through open terrace doors onto an illuminated limestone infinity pool deck",
    zoneTag: "EXTERIOR EXIT DECK",
  },
  {
    code: "05",
    navLabel: "Floorplan",
    eyebrow: "05 / Isometric Circulation",
    title: "Entry to Exit. Mapped.",
    subtitle:
      "Clear spatial zoning balances private bedroom wings with an uninterrupted axial spine from front entry to rear courtyard.",
    image: plateFloorplan,
    alt: "3D isometric cutaway floorplan showing entry foyer, living hall, bedrooms, and infinity pool",
    zoneTag: "ISOMETRIC CUTAWAY",
  },
];

const FLOORPLAN_ZONES = [
  { id: "entry", label: "Entry Foyer", x: "31%", y: "66%" },
  { id: "living", label: "Living Pavilion", x: "50%", y: "53%" },
  { id: "terrace", label: "Pool Terrace Exit", x: "68%", y: "69%" },
  { id: "suite", label: "Private Wing", x: "71%", y: "39%" },
];

interface SpatialWalkthroughSectionProps {
  onEnquireWalkthrough?: () => void;
}

export const SpatialWalkthroughSection: React.FC<SpatialWalkthroughSectionProps> = ({
  onEnquireWalkthrough,
}) => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const entryLineRef = useRef<SVGPathElement | null>(null);
  const planLineRef = useRef<SVGPathElement | null>(null);
  const planOverlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Prepare SVG circulation strokes
      if (entryLineRef.current) {
        const len = entryLineRef.current.getTotalLength();
        gsap.set(entryLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
      }
      if (planLineRef.current) {
        const len = planLineRef.current.getTotalLength();
        gsap.set(planLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
      }

      // Initialize stacked stage layers
      WALKTHROUGH_STAGES.forEach((_, idx) => {
        const layer = layerRefs.current[idx];
        const img = imgRefs.current[idx];
        if (layer) gsap.set(layer, { opacity: idx === 0 ? 1 : 0 });
        if (img) gsap.set(img, { scale: 1 });
      });
      if (planOverlayRef.current) {
        gsap.set(planOverlayRef.current, { opacity: 0, y: 16 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            setScrollProgress(p);
            const idx = Math.min(
              WALKTHROUGH_STAGES.length - 1,
              Math.floor(p * WALKTHROUGH_STAGES.length * 0.999)
            );
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      // Stage 0 -> 1: Trace entry path on exterior & glide forward into Stage 01
      if (entryLineRef.current) {
        tl.to(entryLineRef.current, { strokeDashoffset: 0, duration: 0.7, ease: "none" }, 0);
      }
      if (imgRefs.current[0]) {
        tl.to(imgRefs.current[0], { scale: 1.12, duration: 1, ease: "none" }, 0);
      }

      // Stage 1 -> 2 -> 3 -> 4 transitions: smooth forward camera dolly + crossfade
      for (let i = 1; i < WALKTHROUGH_STAGES.length; i++) {
        const startAt = i - 0.18;
        const layer = layerRefs.current[i];
        const img = imgRefs.current[i];
        const prevLayer = layerRefs.current[i - 1];

        if (layer) {
          tl.to(layer, { opacity: 1, duration: 0.36, ease: "power1.inOut" }, startAt);
        }
        if (prevLayer) {
          tl.to(prevLayer, { opacity: 0, duration: 0.36, ease: "power1.inOut" }, startAt + 0.08);
        }
        if (img) {
          // Isometric floorplan settles into crisp overview; walk-through plates dolly forward
          const targetScale = i === WALKTHROUGH_STAGES.length - 1 ? 1.04 : 1.14;
          tl.fromTo(
            img,
            { scale: i === WALKTHROUGH_STAGES.length - 1 ? 1.1 : 1.0 },
            { scale: targetScale, duration: 1.05, ease: "none" },
            startAt
          );
        }
      }

      // Stage 5: Reveal isometric floorplan circulation line & spec HUD
      if (planLineRef.current) {
        tl.to(planLineRef.current, { strokeDashoffset: 0, duration: 0.75, ease: "power1.out" }, 3.95);
      }
      if (planOverlayRef.current) {
        tl.to(planOverlayRef.current, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 4.05);
      }
    }, sectionRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [prefersReduced]);

  const jumpToStage = (idx: number) => {
    if (prefersReduced || !triggerRef.current) {
      setActiveIndex(idx);
      setScrollProgress(idx / (WALKTHROUGH_STAGES.length - 1));
      return;
    }
    const st = triggerRef.current;
    const targetProgress = (idx + 0.35) / WALKTHROUGH_STAGES.length;
    const clamped = Math.min(0.98, Math.max(0.01, targetProgress));
    const targetY = st.start + (st.end - st.start) * clamped;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const current = WALKTHROUGH_STAGES[activeIndex];

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      aria-label="Architectural Spatial Walkthrough — Entry to Exit"
      style={prefersReduced ? undefined : { height: "340svh" }}
      className="relative w-full bg-[#0A1830] text-[#F7F7F4] border-t border-white/10"
    >
      <div className="sticky top-0 h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Stacked Scroll-Controlled Camera Plates */}
      <div className="absolute inset-0">
        {WALKTHROUGH_STAGES.map((stage, idx) => {
          const isStaticActive = prefersReduced && idx === activeIndex;
          return (
            <div
              key={stage.code}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              style={
                prefersReduced
                  ? { opacity: isStaticActive ? 1 : 0, transition: "opacity 0.35s ease" }
                  : undefined
              }
              className="absolute inset-0 will-change-[opacity]"
            >
              <img
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={stage.image}
                alt={stage.alt}
                className="w-full h-full object-cover object-center will-change-transform"
              />
            </div>
          );
        })}

        {/* Glowing Architectural Circulation Path Overlay — Stage 01 (Exterior Approach) */}
        <svg
          viewBox="0 0 1440 810"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-500 ${
            activeIndex === 0 ? "opacity-90" : "opacity-0"
          }`}
        >
          <defs>
            <filter id="walkthrough-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            ref={entryLineRef}
            d="M 180 650 L 500 545 L 690 468 L 790 495 L 1060 585"
            fill="none"
            stroke="#E66B13"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#walkthrough-glow)"
          />
        </svg>

        {/* Glowing Isometric Floorplan Circulation Spine & Zone Pins — Stage 05 */}
        <div
          ref={planOverlayRef}
          style={prefersReduced ? { opacity: activeIndex === 4 ? 1 : 0 } : undefined}
          className={`pointer-events-none absolute inset-0 ${
            activeIndex === 4 ? "" : "pointer-events-none"
          }`}
        >
          <svg
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full"
          >
            <path
              ref={planLineRef}
              d="M 380 570 L 515 505 L 710 420 L 945 535"
              fill="none"
              stroke="#D7A94B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Architectural Zone Hotspots on Isometric Model */}
          <div className="hidden md:block absolute inset-0">
            {FLOORPLAN_ZONES.map((zone, i) => (
              <div
                key={zone.id}
                style={{ left: zone.x, top: zone.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2"
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E66B13] opacity-60" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E66B13] border border-[#F7F7F4]" />
                </span>
                <span className="bg-[#0A1830]/88 backdrop-blur-sm border border-[#D7A94B]/40 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#F7F7F4] whitespace-nowrap">
                  0{i + 1} · {zone.label}
                </span>
              </div>
            ))}
          </div>

          {/* Right-side Architectural Residence Spec Card */}
          <div className="hidden lg:block pointer-events-auto absolute right-10 xl:right-14 top-1/2 -translate-y-1/2 w-[290px] bg-[#0A1830]/88 backdrop-blur-md border border-white/15 border-l-2 border-l-[#E66B13] p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#D7A94B]">
              Spatial Flow Specification
            </p>
            <h3 className="mt-1.5 font-serif text-2xl text-[#F7F7F4]">
              Residence Flow 01
            </h3>
            <dl className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-[12px]">
              <div className="flex justify-between gap-3">
                <dt className="text-white/55">Entry Threshold</dt>
                <dd className="font-mono text-white">Double-Height Foyer</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-white/55">Axial Spine</dt>
                <dd className="font-mono text-white">18.4m Sightline</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-white/55">Rear Exit</dt>
                <dd className="font-mono text-white">Pocket Glass → Deck</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-white/55">Execution</dt>
                <dd className="font-mono text-[#D7A94B]">Turnkey Civil &amp; Finish</dd>
              </div>
            </dl>
            {onEnquireWalkthrough && (
              <button
                type="button"
                onClick={onEnquireWalkthrough}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#E66B13] hover:bg-[#c9580a] px-4 py-3 text-[10.5px] font-semibold tracking-[0.2em] uppercase text-white transition-colors"
              >
                Plan a Similar Home
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Directional Readability Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(10,24,48,0.88) 0%, rgba(10,24,48,0.52) 38%, rgba(10,24,48,0.12) 70%, rgba(10,24,48,0.25) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0A1830]/92 via-[#0A1830]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A1830]/65 to-transparent"
      />

      {/* Top Architectural Bar */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-3">
          <span className="h-[1.5px] w-8 bg-[#E66B13]" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#D7A94B]">
            Virtual Residence Walkthrough • Entry to Exit
          </span>
        </div>
        <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.2em] uppercase text-white/60 border border-white/15 px-3 py-1 bg-[#0A1830]/50 backdrop-blur-sm">
          {current.zoneTag}
        </span>
      </div>

      {/* Main Left Editorial Overlay */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-[calc(100%-220px)] flex flex-col justify-center">
        <div key={current.code} className="max-w-[560px]">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#E66B13] mb-3">
            {current.eyebrow}
          </p>
          <h2 className="font-serif text-[2.35rem] sm:text-[3.25rem] lg:text-[4rem] font-medium leading-[1.04] tracking-[-0.02em] text-[#F7F7F4]">
            {current.title}
          </h2>
          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-white/78 max-w-[460px]">
            {current.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom Scroll-Linked Stage Rail */}
      <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8">
        {/* Continuous Scroll Progress Hairline */}
        <div className="relative h-[2px] w-full bg-white/15 mb-4 overflow-hidden">
          <div
            className="h-full origin-left transition-transform duration-75"
            style={{
              transform: `scaleX(${prefersReduced ? (activeIndex + 1) / WALKTHROUGH_STAGES.length : Math.max(0.04, scrollProgress)})`,
              background: "linear-gradient(90deg, #E66B13 0%, #D7A94B 100%)",
            }}
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="grid grid-cols-5 gap-2 sm:gap-4 w-full md:w-auto md:min-w-[560px]">
            {WALKTHROUGH_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              return (
                <button
                  key={stage.code}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className="group text-left focus:outline-none py-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] transition-colors ${
                        isActive
                          ? "text-[#E66B13]"
                          : isPast
                          ? "text-[#D7A94B]/85"
                          : "text-white/40 group-hover:text-white/75"
                      }`}
                    >
                      {stage.code}
                    </span>
                    <span
                      className={`text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase truncate transition-colors ${
                        isActive
                          ? "text-white"
                          : isPast
                          ? "text-white/75"
                          : "text-white/45 group-hover:text-white/80"
                      }`}
                    >
                      {stage.navLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-white/55">
            <span>Scroll to Walk Through</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#E66B13]" />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
