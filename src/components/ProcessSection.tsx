import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STAGES, type ProcessStage } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const StageGlyph: React.FC<{ iconKey: ProcessStage["iconKey"]; active: boolean }> = ({
  iconKey,
  active,
}) => {
  const stroke = active ? "#E66B13" : "#102448";
  const accent = "#D7A94B";
  const common = {
    width: 32,
    height: 32,
    viewBox: "0 0 32 32",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: "transition-transform duration-500 group-hover:scale-110",
  };

  switch (iconKey) {
    case "plan":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" stroke={stroke} strokeWidth="1.4" />
          <path d="M4 11H28M12 11V27" stroke={stroke} strokeWidth="1.2" />
          <path d="M16 16H24M16 21H22" stroke={accent} strokeWidth="1.4" />
        </svg>
      );
    case "mobilize":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M6 26H26" stroke={stroke} strokeWidth="1.5" />
          <path d="M10 26V8L25 13" stroke={stroke} strokeWidth="1.4" />
          <path d="M22 12V20" stroke={accent} strokeWidth="1.4" />
          <rect x="19.5" y="20" width="5" height="3.5" stroke={stroke} strokeWidth="1.2" />
          <path d="M7 14L10 8" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case "foundation":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M4 19H28" stroke={accent} strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M7 19V25H25V19" stroke={stroke} strokeWidth="1.4" />
          <path d="M11 19V11M16 19V9M21 19V11" stroke={stroke} strokeWidth="1.4" />
          <path d="M9 13H23" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case "structure":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="6" y="6" width="20" height="20" stroke={stroke} strokeWidth="1.4" />
          <path d="M6 13H26M6 20H26M13 6V26M19 6V26" stroke={stroke} strokeWidth="1.2" />
          <path d="M6 6L13 13" stroke={accent} strokeWidth="1.3" />
        </svg>
      );
    case "masonry":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="4" y="8" width="24" height="16" stroke={stroke} strokeWidth="1.4" />
          <path d="M4 13.3H28M4 18.6H28" stroke={stroke} strokeWidth="1.2" />
          <path d="M12 8V13.3M20 8V13.3M8 13.3V18.6M16 13.3V18.6M24 13.3V18.6M12 18.6V24M20 18.6V24" stroke={accent} strokeWidth="1.2" />
        </svg>
      );
    case "finish":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M6 26L16 6L26 26H6Z" stroke={stroke} strokeWidth="1.4" />
          <path d="M16 6V26" stroke={accent} strokeWidth="1.2" />
          <path d="M11 16H21" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case "handover":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="5" y="10" width="22" height="16" stroke={stroke} strokeWidth="1.4" />
          <path d="M4 11L16 5L28 11" stroke={stroke} strokeWidth="1.4" />
          <path d="M11.5 18.5L14.5 21.5L21 15" stroke={accent} strokeWidth="1.6" />
        </svg>
      );
  }
};

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const [activeStage, setActiveStage] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressLineRef.current && trackRef.current && !prefersReduced) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 68%",
              end: "bottom 62%",
              scrub: 0.4,
            },
          }
        );
      }

      // Highlight active node as each stage enters center viewport
      const items = gsap.utils.toArray<HTMLElement>("[data-process-stage]");
      items.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 42%",
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#F7F7F4] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 arch-grid-light opacity-70" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24">
          <SectionHeading
            index="04"
            eyebrow="Our Construction Process"
            title={"Structured Execution.\nSeamless Delivery."}
            subtitle="A disciplined seven-stage methodology that transforms architectural drawings into durable, inspection-ready structures with clarity at every phase."
          />

          <div className="flex items-center gap-3 self-start lg:self-end border border-[#102448]/15 bg-white/80 px-4 py-2.5">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#202633]/60">
              Active Stage
            </span>
            <span className="h-3 w-px bg-[#102448]/20" />
            <span className="font-mono text-xs font-medium text-[#E66B13] tabular-nums">
              0{activeStage + 1} / 07
            </span>
          </div>
        </div>

        {/* Interactive Vertical Timeline */}
        <div ref={trackRef} className="relative">
          {/* Base structural spine line */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] lg:left-1/2 top-2 bottom-2 w-px bg-[#102448]/15 lg:-translate-x-1/2"
          />

          {/* Progressive scroll-drawn orange/gold spine line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-[19px] lg:left-1/2 top-2 bottom-2 w-[2px] origin-top lg:-translate-x-1/2 will-change-transform"
            style={{
              transform: prefersReduced ? "scaleY(1)" : "scaleY(0)",
              background: "linear-gradient(180deg, #E66B13 0%, #D7A94B 100%)",
            }}
          />

          <ol className="space-y-10 sm:space-y-12 lg:space-y-14">
            {PROCESS_STAGES.map((stage, idx) => {
              const isLeft = idx % 2 === 0;
              const isActive = idx === activeStage;
              const isReached = idx <= activeStage;

              return (
                <li
                  key={stage.number}
                  data-process-stage={stage.number}
                  className="relative grid grid-cols-1 lg:grid-cols-12 items-center"
                >
                  {/* Timeline Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 lg:left-1/2 top-7 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10 flex items-center justify-center"
                  >
                    <div
                      className={`w-10 h-10 flex items-center justify-center border font-mono text-[11px] font-medium transition-all duration-500 ${
                        isActive
                          ? "bg-[#E66B13] border-[#E66B13] text-white scale-110 shadow-[0_0_0_6px_rgba(230,107,19,0.16)]"
                          : isReached
                          ? "bg-[#102448] border-[#102448] text-[#D7A94B]"
                          : "bg-[#F7F7F4] border-[#102448]/25 text-[#102448]/60"
                      }`}
                    >
                      {stage.number}
                    </div>
                  </div>

                  {/* Horizontal connector hairline on desktop */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-1/2 h-px w-10 transition-colors duration-500 ${
                      isLeft ? "right-1/2 mr-5" : "left-1/2 ml-5"
                    } ${isReached ? "bg-[#E66B13]/65" : "bg-[#102448]/15"}`}
                  />

                  {/* Stage Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 24, x: isLeft ? -18 : 18 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.75, ease: EASE }}
                    onMouseEnter={() => setActiveStage(idx)}
                    className={`group pl-14 sm:pl-16 lg:pl-0 ${
                      isLeft
                        ? "lg:col-span-5 lg:col-start-1"
                        : "lg:col-span-5 lg:col-start-8"
                    }`}
                  >
                    <div
                      className={`relative bg-white border p-6 sm:p-8 transition-all duration-500 ${
                        isActive
                          ? "border-[#E66B13]/55 shadow-[0_22px_50px_-24px_rgba(16,36,72,0.22)]"
                          : "border-[#102448]/12 hover:border-[#102448]/30"
                      }`}
                    >
                      {/* Top accent rule */}
                      <div
                        className={`absolute top-0 left-0 right-0 h-[2px] bg-[#E66B13] origin-left transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13]">
                            Stage {stage.number} — {stage.phase}
                          </p>
                          <h3 className="mt-1.5 font-serif text-[1.7rem] sm:text-[1.95rem] font-medium leading-[1.15] text-[#102448]">
                            {stage.title}
                          </h3>
                        </div>
                        <div className="shrink-0 w-12 h-12 border border-[#102448]/10 bg-[#F7F7F4] flex items-center justify-center">
                          <StageGlyph iconKey={stage.iconKey} active={isActive} />
                        </div>
                      </div>

                      <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#202633]/76">
                        {stage.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#102448]/10 flex flex-wrap gap-x-4 gap-y-1.5">
                        {stage.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] uppercase text-[#102448]/72"
                          >
                            <span className="w-1 h-1 bg-[#D7A94B]" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Opposite-side subtle architectural ghost label on desktop */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:flex flex-col ${
                      isLeft
                        ? "lg:col-span-5 lg:col-start-8 items-start pl-6"
                        : "lg:col-span-5 lg:col-start-1 lg:row-start-1 items-end pr-6 text-right"
                    }`}
                  >
                    <span
                      className={`font-serif text-[4.5rem] leading-none transition-colors duration-500 select-none ${
                        isActive ? "text-[#102448]/14" : "text-[#102448]/[0.05]"
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#102448]/38 mt-1">
                      {stage.phase}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
