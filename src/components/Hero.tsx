import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { COMPANY, HERO_STAGES } from "../data/companyData";

gsap.registerPlugin(ScrollTrigger);

const STAGE_DURATION_MS = 4800;
const TRANSITION_DURATION_S = 1.65;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(prefersReduced ? 3 : 0);
  const [prevIndex, setPrevIndex] = useState<number>(prefersReduced ? 3 : 0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReduced);
  const [transitionKey, setTransitionKey] = useState<number>(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageParallaxRef = useRef<HTMLDivElement | null>(null);
  const pointerLayerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const activeLayerRef = useRef<HTMLDivElement | null>(null);
  const scanLineRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const goToStage = useCallback(
    (next: number) => {
      const normalized = (next + HERO_STAGES.length) % HERO_STAGES.length;
      if (normalized === activeIndex) return;
      setDirection(
        normalized > activeIndex || (activeIndex === HERO_STAGES.length - 1 && normalized === 0)
          ? 1
          : -1
      );
      setPrevIndex(activeIndex);
      setActiveIndex(normalized);
      setTransitionKey((k) => k + 1);
    },
    [activeIndex]
  );

  // Automatic cinematic film sequence
  useEffect(() => {
    if (!isPlaying || prefersReduced) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      goToStage(activeIndex + 1);
    }, STAGE_DURATION_MS);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [activeIndex, isPlaying, prefersReduced, goToStage]);

  // GSAP architectural curtain wipe + luminous scan-line reveal on stage change
  // useLayoutEffect prevents any single-frame flash of the unclipped incoming stage
  useLayoutEffect(() => {
    if (prefersReduced || transitionKey === 0) return;
    const layer = activeLayerRef.current;
    const line = scanLineRef.current;
    if (!layer) return;

    const fromClip = direction === 1 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)";
    const toClip = "inset(0% 0% 0% 0%)";
    const fromX = direction === 1 ? "0%" : "100%";
    const toX = direction === 1 ? "100%" : "0%";

    const tl = gsap.timeline();
    tl.fromTo(
      layer,
      { clipPath: fromClip, opacity: 1 },
      {
        clipPath: toClip,
        duration: TRANSITION_DURATION_S,
        ease: "power3.inOut",
      },
      0
    );

    if (line) {
      tl.fromTo(
        line,
        { left: fromX, opacity: 0 },
        {
          left: toX,
          opacity: 1,
          duration: TRANSITION_DURATION_S,
          ease: "power3.inOut",
        },
        0
      ).to(line, { opacity: 0, duration: 0.35, ease: "power2.out" }, TRANSITION_DURATION_S - 0.15);
    }

    return () => {
      tl.kill();
    };
  }, [transitionKey, direction, prefersReduced]);

  // Subtle pointer parallax (60fps via GSAP quickTo)
  useEffect(() => {
    if (prefersReduced) return;
    const el = pointerLayerRef.current;
    const section = sectionRef.current;
    if (!el || !section) return;

    const xTo = gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * -18);
      yTo(ny * -12);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReduced]);

  // Scroll-linked cinematic depth parallax
  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      if (stageParallaxRef.current) {
        gsap.to(stageParallaxRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -8,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "80% top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const currentStage = HERO_STAGES[activeIndex];
  const previousStage = HERO_STAGES[prevIndex];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="D&D SERVICES Cinematic Architectural Showcase"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0A1830] text-[#F7F7F4] flex flex-col justify-between"
    >
      {/* Background Architectural Film Stage */}
      <div
        ref={stageParallaxRef}
        className="absolute inset-0 -top-[6%] -bottom-[6%] will-change-transform"
      >
        <div
          ref={pointerLayerRef}
          className="relative w-full h-full scale-[1.04] will-change-transform"
        >
          {/* Underlying previous stage layer (prevents any seam or flash) */}
          <div className="absolute inset-0">
            <img
              src={previousStage.image}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-[68%_center] sm:object-center scale-[1.04]"
            />
          </div>

          {/* Incoming / active stage layer revealed via architectural clip-path wipe */}
          <div
            key={transitionKey}
            ref={activeLayerRef}
            className="absolute inset-0 will-change-[clip-path]"
            style={{
              clipPath:
                prefersReduced || transitionKey === 0
                  ? "inset(0% 0% 0% 0%)"
                  : direction === 1
                  ? "inset(0% 100% 0% 0%)"
                  : "inset(0% 0% 0% 100%)",
            }}
          >
            <motion.img
              src={currentStage.image}
              alt={`Architectural transformation — ${currentStage.phase}`}
              initial={prefersReduced ? false : { scale: 1.09 }}
              animate={{ scale: 1.02 }}
              transition={{
                duration: prefersReduced ? 0 : STAGE_DURATION_MS / 1000 + 1.4,
                ease: "linear",
              }}
              className="w-full h-full object-cover object-[68%_center] sm:object-center will-change-transform"
            />
          </div>

          {/* Preload all 4 stages invisibly for guaranteed instant decoding */}
          <div className="hidden" aria-hidden="true">
            {HERO_STAGES.map((s) => (
              <img key={s.id} src={s.image} alt="" />
            ))}
          </div>

          {/* Luminous architectural reveal scan-line */}
          <div
            ref={scanLineRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] opacity-0 z-10 -translate-x-1/2"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, #D7A94B 20%, #E66B13 50%, #D7A94B 80%, transparent 100%)",
              boxShadow: "0 0 28px 4px rgba(230, 107, 19, 0.55)",
            }}
          />
        </div>
      </div>

      {/* Subtle Blueprint Elevation Overlay — fades gracefully as building completes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-1000"
        style={{ opacity: currentStage.blueprintOpacity }}
      >
        <div className="absolute inset-0 arch-grid-dark" />
        {/* Architectural datum lines on right side */}
        <div className="hidden md:block absolute right-10 top-[22%] bottom-[24%] w-px bg-white/25">
          <span className="absolute -top-2 right-3 font-mono text-[9px] tracking-[0.2em] text-[#D7A94B]/90">
            EL +14.40M
          </span>
          <span className="absolute top-1/3 right-3 font-mono text-[9px] tracking-[0.2em] text-white/60">
            EL +09.60M
          </span>
          <span className="absolute top-2/3 right-3 font-mono text-[9px] tracking-[0.2em] text-white/60">
            EL +04.80M
          </span>
          <span className="absolute -bottom-2 right-3 font-mono text-[9px] tracking-[0.2em] text-[#D7A94B]/90">
            EL ±00.00M
          </span>
        </div>
        {/* Corner crosshair ticks */}
        <svg
          className="hidden sm:block absolute left-8 top-28 w-5 h-5 text-[#D7A94B]/70"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path d="M10 0V20M0 10H20" stroke="currentColor" strokeWidth="0.75" />
        </svg>
        <svg
          className="hidden sm:block absolute right-8 top-28 w-5 h-5 text-[#D7A94B]/70"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path d="M10 0V20M0 10H20" stroke="currentColor" strokeWidth="0.75" />
        </svg>
      </div>

      {/* Directional Readability Scrims (preserves crisp building visibility on the right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(98deg, rgba(10,24,48,0.92) 0%, rgba(10,24,48,0.78) 38%, rgba(10,24,48,0.28) 68%, rgba(10,24,48,0.14) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 z-10 bg-gradient-to-t from-[#0A1830]/92 via-[#0A1830]/45 to-transparent"
      />

      {/* Top spacer for fixed navbar */}
      <div className="h-24 sm:h-28 shrink-0" />

      {/* Main Hero Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-8 sm:py-12 will-change-transform"
      >
        <div className="max-w-[740px]">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }}
            className="inline-flex items-center gap-3.5 mb-6"
          >
            <span className="h-[1.5px] w-10 bg-[#E66B13]" />
            <span className="font-sans text-[11px] sm:text-[12px] font-semibold tracking-[0.34em] uppercase text-[#D7A94B]">
              {COMPANY.name}
            </span>
          </motion.div>

          {/* Monumental Editorial Display Heading */}
          <h1 className="font-serif text-[2.65rem] sm:text-[3.8rem] md:text-[4.5rem] xl:text-[5.25rem] font-medium leading-[1.02] tracking-[-0.02em] text-[#F7F7F4]">
            {[
              { text: "Precision in Execution.", italic: false },
              { text: "Excellence in Engineering.", italic: false },
              { text: "Built to Last.", italic: true },
            ].map((line, idx) => (
              <span key={line.text} className="block overflow-hidden pb-1.5">
                <motion.span
                  className={`block ${
                    line.italic ? "italic font-normal text-[#E6C67C]" : ""
                  }`}
                  initial={{ y: "108%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.28 + idx * 0.14,
                    ease: EASE_OUT,
                  }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Sectors & Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78, ease: EASE_OUT }}
            className="mt-7 space-y-2"
          >
            <p className="text-[13px] sm:text-[14px] font-medium tracking-[0.14em] uppercase text-[#F7F7F4]/92">
              {COMPANY.sectors}
            </p>
            <p className="font-mono text-[11px] sm:text-[12px] tracking-[0.12em] text-[#F7F7F4]/68">
              {COMPANY.experienceLine}
            </p>
          </motion.div>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: EASE_OUT }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("projects");
              }}
              className="btn-sweep btn-sweep-orange group inline-flex items-center justify-center gap-3 bg-[#E66B13] px-7 py-4 text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-white"
            >
              Explore Our Projects
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="btn-sweep btn-sweep-light inline-flex items-center justify-center gap-3 border border-white/35 bg-white/[0.03] px-7 py-4 text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-white hover:text-[#102448] transition-colors duration-300"
            >
              Discuss Your Project
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Interactive Architectural Stage Rail */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8">
        <div className="border-t border-white/15 pt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          {/* Active Stage Readout + Controls */}
          <div className="flex items-start sm:items-center gap-4">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause architectural sequence" : "Play architectural sequence"}
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 border border-white/25 text-white/85 hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13]">
                  Stage {currentStage.code} / 04
                </span>
                <span className="h-px w-4 bg-white/25" />
                <span className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F7F7F4]">
                  {currentStage.phase}
                </span>
              </div>
              <p className="mt-1 text-[12px] text-white/62 truncate max-w-[380px]">
                {currentStage.caption}
              </p>
            </div>
          </div>

          {/* 4-Stage Interactive Scrubber */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 w-full lg:w-auto lg:min-w-[460px]">
            {HERO_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    goToStage(idx);
                  }}
                  aria-current={isActive ? "step" : undefined}
                  className="group text-left focus:outline-none"
                >
                  <div className="relative h-[2px] w-full bg-white/20 overflow-hidden mb-2">
                    {isCompleted && (
                      <div className="absolute inset-0 bg-[#D7A94B]/80" />
                    )}
                    {isActive && (
                      <motion.div
                        key={`${transitionKey}-${isPlaying}`}
                        className="absolute inset-y-0 left-0 bg-[#E66B13]"
                        initial={{ width: isPlaying && !prefersReduced ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: isPlaying && !prefersReduced ? STAGE_DURATION_MS / 1000 : 0.25,
                          ease: "linear",
                        }}
                      />
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] transition-colors ${
                        isActive ? "text-[#E66B13]" : "text-white/45 group-hover:text-white/75"
                      }`}
                    >
                      {stage.code}
                    </span>
                    <span
                      className={`text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase truncate transition-colors ${
                        isActive ? "text-white" : "text-white/55 group-hover:text-white/85"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Scroll Cue */}
          <button
            type="button"
            onClick={() => scrollTo("about")}
            aria-label="Scroll to About section"
            className="hidden xl:inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-white/55 hover:text-[#D7A94B] transition-colors"
          >
            Scroll
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
};
