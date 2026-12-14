import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Film, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { HERO_STAGES } from "../data/companyData";

gsap.registerPlugin(ScrollTrigger);

const STAGE_DURATION_MS = 4800;
const TRANSITION_DURATION_S = 1.65;

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [viewMode, setViewMode] = useState<"film" | "stages">("film");
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState<number>(prefersReduced ? 3 : 0);
  const [prevIndex, setPrevIndex] = useState<number>(prefersReduced ? 3 : 0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReduced);
  const [transitionKey, setTransitionKey] = useState<number>(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageParallaxRef = useRef<HTMLDivElement | null>(null);
  const pointerLayerRef = useRef<HTMLDivElement | null>(null);
  const activeLayerRef = useRef<HTMLDivElement | null>(null);
  const scanLineRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const goToStage = useCallback(
    (next: number) => {
      const normalized = (next + HERO_STAGES.length) % HERO_STAGES.length;
      if (viewMode === "stages" && normalized === activeIndex) return;
      setDirection(
        normalized > activeIndex || (activeIndex === HERO_STAGES.length - 1 && normalized === 0)
          ? 1
          : -1
      );
      setPrevIndex(activeIndex);
      setActiveIndex(normalized);
      setViewMode("stages");
      setTransitionKey((k) => k + 1);
    },
    [activeIndex, viewMode]
  );

  // Sync hero background video playback & mute state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
    if (viewMode === "film" && isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [viewMode, isPlaying, isMuted]);

  // Automatic cinematic film sequence (when in 4-stage mode)
  useEffect(() => {
    if (viewMode !== "stages" || !isPlaying || prefersReduced) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      goToStage(activeIndex + 1);
    }, STAGE_DURATION_MS);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [viewMode, activeIndex, isPlaying, prefersReduced, goToStage]);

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

          {/* Hero Showcase Video Layer (active in Site Film mode) */}
          <video
            ref={videoRef}
            src="/videos/dd-service.mp4"
            poster={HERO_STAGES[3].image}
            autoPlay={!prefersReduced}
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            aria-label="D&D Services residential showcase film"
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              viewMode === "film" ? "opacity-100 z-[5]" : "opacity-0 pointer-events-none z-0"
            }`}
          />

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
        style={{ opacity: viewMode === "film" ? 0.14 : currentStage.blueprintOpacity }}
      >
        <div className="absolute inset-0 arch-grid-dark" />
        {/* Architectural datum line on right side */}
        <div className="hidden md:block absolute right-10 top-[22%] bottom-[24%] w-px bg-white/25" />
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

      {/* Subtle Edge Vignettes for Navbar & Bottom Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 z-10 bg-gradient-to-b from-[#0A1830]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 z-10 bg-gradient-to-t from-[#0A1830]/80 via-[#0A1830]/35 to-transparent"
      />

      {/* Spacer keeping bottom control rail anchored */}
      <div className="flex-1" />

      {/* Bottom Interactive Visual Stage Rail (icon & bar controls only, no hero text) */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8">
        <div className="border-t border-white/15 pt-5 flex items-center justify-between gap-5">
          {/* Playback + Sound / Film Icon Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause showcase" : "Play showcase"}
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 border border-white/25 text-white/85 hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={() => {
                if (viewMode !== "film") {
                  setViewMode("film");
                  setIsPlaying(true);
                } else {
                  setIsMuted((m) => !m);
                }
              }}
              aria-label={
                viewMode === "film"
                  ? isMuted
                    ? "Unmute hero video"
                    : "Mute hero video"
                  : "Switch back to hero film"
              }
              title={
                viewMode === "film"
                  ? isMuted
                    ? "Unmute video audio"
                    : "Mute video audio"
                  : "Switch to Site Film"
              }
              className={`shrink-0 inline-flex items-center justify-center w-9 h-9 border transition-colors ${
                viewMode === "film"
                  ? "border-[#E66B13]/80 bg-[#E66B13]/15 text-[#F7F7F4] hover:bg-[#E66B13]/25"
                  : "border-white/25 text-white/75 hover:border-[#E66B13] hover:text-[#E66B13]"
              }`}
            >
              {viewMode === "film" ? (
                isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-[#E66B13]" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#D7A94B]" />
                )
              ) : (
                <Film className="w-3.5 h-3.5 text-[#E66B13]" />
              )}
            </button>
          </div>

          {/* 4-Stage Visual Scrubber Bars */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-[360px] lg:min-w-[420px]">
            {HERO_STAGES.map((stage, idx) => {
              const isActive = viewMode === "stages" && idx === activeIndex;
              const isCompleted = viewMode === "stages" && idx < activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    goToStage(idx);
                  }}
                  aria-label={`Stage ${stage.code}`}
                  aria-current={isActive ? "step" : undefined}
                  className="group py-2 focus:outline-none"
                >
                  <div className="relative h-[3px] w-full bg-white/25 overflow-hidden group-hover:bg-white/40 transition-colors">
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
                </button>
              );
            })}
          </div>

          {/* Icon-only Scroll Cue */}
          <button
            type="button"
            onClick={() => scrollTo("about")}
            aria-label="Scroll to About section"
            className="inline-flex items-center justify-center w-9 h-9 border border-white/20 text-white/70 hover:border-[#D7A94B] hover:text-[#D7A94B] transition-colors"
          >
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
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
