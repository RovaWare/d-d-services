import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  { code: "01", label: "Residence", x: 165, threshold: 0 },
  { code: "02", label: "Structural", x: 430, threshold: 0.28 },
  { code: "03", label: "Commercial", x: 830, threshold: 0.62 },
  { code: "04", label: "Industrial PEB", x: 1165, threshold: 0.86 },
] as const;

export const ElevationStudySection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeStage, setActiveStage] = useState<number>(prefersReduced ? 3 : 0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const truckRef = useRef<SVGGElement | null>(null);
  const wheelFrontRef = useRef<SVGGElement | null>(null);
  const wheelRearRef = useRef<SVGGElement | null>(null);
  const trolleyRef = useRef<SVGGElement | null>(null);
  const cableLeftRef = useRef<SVGLineElement | null>(null);
  const cableRightRef = useRef<SVGLineElement | null>(null);
  const loadGroupRef = useRef<SVGGElement | null>(null);
  const progressBarRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom 10%",
          scrub: 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            let nextIdx = 0;
            for (let i = STAGES.length - 1; i >= 0; i--) {
              if (p >= STAGES[i].threshold) {
                nextIdx = i;
                break;
              }
            }
            setActiveStage((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      // Truck drives horizontally across the elevation datum line from 01 -> 04
      if (truckRef.current) {
        tl.fromTo(
          truckRef.current,
          { x: 130 },
          { x: 960, ease: "none", duration: 1 },
          0
        );
      }

      // Wheels rotate proportionally around exact axle centers
      if (wheelRearRef.current) {
        tl.fromTo(
          wheelRearRef.current,
          { rotation: 0, svgOrigin: "22 205" },
          { rotation: 980, svgOrigin: "22 205", ease: "none", duration: 1 },
          0
        );
      }
      if (wheelFrontRef.current) {
        tl.fromTo(
          wheelFrontRef.current,
          { rotation: 0, svgOrigin: "69 205" },
          { rotation: 980, svgOrigin: "69 205", ease: "none", duration: 1 },
          0
        );
      }

      // Active datum highlight line advances along the ground track
      if (progressBarRef.current) {
        tl.fromTo(
          progressBarRef.current,
          { attr: { x2: 165 } },
          { attr: { x2: 1165 }, ease: "none", duration: 1 },
          0
        );
      }

      // Crane trolley glides rightward along the jib
      if (trolleyRef.current) {
        tl.fromTo(
          trolleyRef.current,
          { x: 0 },
          { x: 165, ease: "none", duration: 1 },
          0
        );
      }

      // Hoist cables + suspended precast module lower smoothly into place
      if (cableLeftRef.current && cableRightRef.current && loadGroupRef.current) {
        tl.fromTo(
          [cableLeftRef.current, cableRightRef.current],
          { attr: { y2: 112 } },
          { attr: { y2: 146 }, ease: "sine.inOut", duration: 1 },
          0
        );
        tl.fromTo(
          loadGroupRef.current,
          { y: 0 },
          { y: 34, ease: "sine.inOut", duration: 1 },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const currentStage = STAGES[activeStage];

  return (
    <section
      ref={sectionRef}
      aria-label="Elevation Study — Active Site Execution"
      className="relative w-full bg-[#F7F7F4] border-b border-[#102448]/[0.08] overflow-hidden pt-7 pb-5 sm:pt-9 sm:pb-6 select-none"
    >
      {/* Subtle architectural vertical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 arch-grid-light opacity-80"
      />

      {/* Top Specification Header */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="inline-flex flex-wrap items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E66B13]" />
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#102448]/65">
            Elevation Study — Active Site Execution
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-[#102448]/20" />
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.2em] uppercase text-[#E66B13]">
            {currentStage.code} / {currentStage.label}
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/45">
          Scale 1:200 • D&amp;D Services
        </span>
      </div>

      {/* Scroll-Driven Architectural Elevation Canvas */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-2 sm:px-6 lg:px-10">
        <svg
          viewBox="0 0 1400 258"
          className="w-full h-auto min-h-[155px] sm:min-h-[195px] md:min-h-[225px] overflow-visible"
          role="img"
          aria-label="Architectural site execution elevation showing crane hoisting structural module and site truck moving along stages 01 through 04"
        >
          {/* Vertical datum grid guides for 01..04 */}
          {STAGES.map((stage, idx) => {
            const isReached = idx <= activeStage;
            const isCurrent = idx === activeStage;
            return (
              <g key={stage.code}>
                <line
                  x1={stage.x}
                  y1={12}
                  x2={stage.x}
                  y2={216}
                  stroke={isCurrent ? "#E66B13" : "#102448"}
                  strokeOpacity={isCurrent ? "0.22" : "0.06"}
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1={stage.x}
                  y1={211}
                  x2={stage.x}
                  y2={221}
                  stroke={isReached ? "#E66B13" : "#102448"}
                  strokeOpacity={isReached ? "0.9" : "0.35"}
                  strokeWidth={isReached ? "1.5" : "1"}
                />
                {isReached && (
                  <circle
                    cx={stage.x}
                    cy={216}
                    r={isCurrent ? 3.2 : 2.2}
                    fill="#E66B13"
                  />
                )}
                <text
                  x={stage.x}
                  y={240}
                  textAnchor="middle"
                  fill={isCurrent ? "#E66B13" : "#102448"}
                  fillOpacity={isReached ? (isCurrent ? "1" : "0.78") : "0.45"}
                  fontSize="11"
                  fontWeight={isCurrent ? "600" : "400"}
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  letterSpacing="0.16em"
                >
                  {stage.code}
                </text>
              </g>
            );
          })}

          {/* STAGE 01 — Modern Residential / Plinth Frame */}
          <g
            stroke="#102448"
            strokeOpacity={activeStage >= 0 ? "0.28" : "0.18"}
            strokeWidth="1.2"
            fill="none"
            className="transition-opacity duration-500"
          >
            <rect x="64" y="204" width="206" height="12" />
            <line x1="54" y1="210" x2="64" y2="210" />
            <rect x="80" y="150" width="166" height="54" />
            <rect x="68" y="143" width="196" height="7" />
            <rect x="116" y="118" width="96" height="25" />
            <line x1="108" y1="118" x2="220" y2="118" />
            <line x1="112" y1="150" x2="112" y2="204" />
            <line x1="152" y1="150" x2="152" y2="204" />
            <line x1="196" y1="150" x2="196" y2="204" />
            <line x1="224" y1="150" x2="224" y2="204" />
          </g>

          {/* STAGE 02/03 — Multi-Story Structural Core Under Construction */}
          <g
            stroke="#102448"
            strokeOpacity={activeStage >= 1 ? "0.28" : "0.17"}
            strokeWidth="1.2"
            fill="none"
            className="transition-opacity duration-500"
          >
            <rect x="438" y="128" width="268" height="88" />
            <line x1="432" y1="158" x2="712" y2="158" />
            <line x1="432" y1="187" x2="712" y2="187" />
            <line x1="432" y1="128" x2="712" y2="128" />
            <line x1="486" y1="128" x2="486" y2="216" />
            <line x1="538" y1="128" x2="538" y2="216" />
            <line x1="590" y1="128" x2="590" y2="216" />
            <line x1="642" y1="128" x2="642" y2="216" />
            {/* Adjacent Stage 03 commercial frame */}
            <rect
              x="752"
              y="164"
              width="138"
              height="52"
              strokeOpacity={activeStage >= 2 ? "0.28" : "0.14"}
            />
            <line x1="786" y1="164" x2="786" y2="216" strokeOpacity={activeStage >= 2 ? "0.25" : "0.14"} />
            <line x1="822" y1="164" x2="822" y2="216" strokeOpacity={activeStage >= 2 ? "0.25" : "0.14"} />
            <line x1="856" y1="164" x2="856" y2="216" strokeOpacity={activeStage >= 2 ? "0.25" : "0.14"} />
          </g>

          {/* STAGE 04 — Industrial PEB / Warehouse Elevation */}
          <g
            stroke="#102448"
            strokeOpacity={activeStage >= 3 ? "0.34" : "0.18"}
            strokeWidth="1.25"
            fill="none"
            className="transition-opacity duration-500"
          >
            <polygon points="1038,150 1165,104 1292,150" />
            <line x1="1030" y1="152" x2="1165" y2="103" />
            <line x1="1165" y1="103" x2="1300" y2="152" />
            <rect x="1044" y="150" width="242" height="66" />
            <rect x="1072" y="166" width="44" height="50" />
            <rect x="1143" y="166" width="44" height="50" />
            <rect x="1214" y="166" width="44" height="50" />
            <line x1="1044" y1="158" x2="1286" y2="158" strokeOpacity="0.14" />
          </g>

          {/* TOWER CRANE (Fixed Structural Assembly at x=392) */}
          <g>
            <rect
              x="372"
              y="206"
              width="40"
              height="10"
              fill="#102448"
              fillOpacity="0.16"
              stroke="#102448"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />

            <g stroke="#102448" strokeOpacity="0.6" strokeWidth="1.25" fill="none">
              <line x1="383" y1="54" x2="383" y2="206" />
              <line x1="401" y1="54" x2="401" y2="206" />
              {[54, 73, 92, 111, 130, 149, 168, 187].map((y) => (
                <g key={y}>
                  <line x1="383" y1={y} x2="401" y2={y + 19} strokeOpacity="0.45" />
                  <line x1="401" y1={y} x2="383" y2={y + 19} strokeOpacity="0.45" />
                  <line x1="383" y1={y + 19} x2="401" y2={y + 19} strokeOpacity="0.45" />
                </g>
              ))}
            </g>

            <polygon
              points="383,54 392,22 401,54"
              fill="none"
              stroke="#102448"
              strokeOpacity="0.65"
              strokeWidth="1.3"
            />
            <rect x="401" y="57" width="13" height="11" fill="#E66B13" fillOpacity="0.92" />

            <line x1="392" y1="22" x2="306" y2="54" stroke="#102448" strokeOpacity="0.45" strokeWidth="1.1" />
            <line x1="392" y1="22" x2="625" y2="54" stroke="#102448" strokeOpacity="0.45" strokeWidth="1.1" />
            <line x1="392" y1="22" x2="736" y2="54" stroke="#102448" strokeOpacity="0.35" strokeWidth="1" />

            <g stroke="#102448" strokeOpacity="0.6" strokeWidth="1.2" fill="none">
              <line x1="296" y1="54" x2="383" y2="54" />
              <line x1="296" y1="64" x2="383" y2="64" />
              <line x1="296" y1="54" x2="296" y2="64" />
              <line x1="325" y1="54" x2="325" y2="64" />
              <line x1="354" y1="54" x2="354" y2="64" />
            </g>
            <rect x="302" y="64" width="24" height="13" fill="#102448" fillOpacity="0.82" />

            <g stroke="#102448" strokeOpacity="0.6" strokeWidth="1.2" fill="none">
              <line x1="401" y1="54" x2="754" y2="54" />
              <line x1="401" y1="64" x2="754" y2="64" />
              {Array.from({ length: 16 }).map((_, i) => {
                const x = 401 + i * 22;
                return (
                  <g key={x}>
                    <line x1={x} y1="54" x2={x + 22} y2="64" strokeOpacity="0.4" />
                    <line x1={x + 22} y1="54" x2={x + 22} y2="64" strokeOpacity="0.4" />
                  </g>
                );
              })}
            </g>
            <circle cx="754" cy="54" r="2.5" fill="#E66B13" />

            {/* SCROLL-ANIMATED CRANE TROLLEY & SUSPENDED MODULE */}
            <g ref={trolleyRef}>
              <rect x="498" y="63" width="24" height="7" fill="#102448" />
              <circle cx="503" cy="64" r="2" fill="#E66B13" />
              <circle cx="517" cy="64" r="2" fill="#E66B13" />

              <line
                ref={cableLeftRef}
                x1="504"
                y1="70"
                x2="504"
                y2="112"
                stroke="#102448"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              <line
                ref={cableRightRef}
                x1="516"
                y1="70"
                x2="516"
                y2="112"
                stroke="#102448"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />

              <g ref={loadGroupRef}>
                <rect x="502" y="109" width="16" height="5" fill="#E66B13" />
                <line x1="510" y1="114" x2="486" y2="124" stroke="#102448" strokeOpacity="0.55" strokeWidth="1" />
                <line x1="510" y1="114" x2="534" y2="124" stroke="#102448" strokeOpacity="0.55" strokeWidth="1" />
                <rect
                  x="484"
                  y="124"
                  width="52"
                  height="20"
                  fill="#F7F7F4"
                  stroke="#E66B13"
                  strokeWidth="1.5"
                />
                <line x1="484" y1="124" x2="536" y2="144" stroke="#102448" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="536" y1="124" x2="484" y2="144" stroke="#102448" strokeOpacity="0.35" strokeWidth="1" />
              </g>
            </g>
          </g>

          {/* Ground Datum Line & Progress Highlight */}
          <line
            x1="36"
            y1="216"
            x2="1364"
            y2="216"
            stroke="#102448"
            strokeOpacity="0.28"
            strokeWidth="1.25"
          />
          <line
            ref={progressBarRef}
            x1="165"
            y1="216"
            x2={prefersReduced ? 1165 : 165}
            y2="216"
            stroke="#E66B13"
            strokeWidth="2"
          />

          {/* SCROLL-ANIMATED SITE DUMP / MIXER TRUCK (GSAP drives x from 130 -> 960 on scroll) */}
          <g ref={truckRef} transform={prefersReduced ? "translate(620, 0)" : undefined}>
            <ellipse cx="44" cy="216" rx="44" ry="2.2" fill="#102448" fillOpacity="0.14" />

            <rect x="6" y="196" width="76" height="6" rx="1" fill="#102448" />
            <rect x="52" y="176" width="3" height="20" fill="#102448" />

            <polygon points="4,174 52,174 54,196 10,196" fill="#E66B13" />
            <polygon points="0,170 55,170 52,174 4,174" fill="#102448" />
            <line x1="20" y1="174" x2="22" y2="196" stroke="#102448" strokeWidth="2" />
            <line x1="36" y1="174" x2="38" y2="196" stroke="#102448" strokeWidth="2" />

            <polygon points="56,174 74,174 83,186 83,202 56,202" fill="#102448" />
            <polygon points="60,178 72,178 78,186 60,186" fill="#F7F7F4" />
            <rect x="81" y="194" width="5" height="4" fill="#E66B13" />
            <rect x="82" y="198" width="4" height="4" fill="#102448" />

            <g ref={wheelRearRef}>
              <circle cx="22" cy="205" r="10.5" fill="#102448" />
              <circle cx="22" cy="205" r="5" fill="#F7F7F4" />
              <line x1="17" y1="205" x2="27" y2="205" stroke="#102448" strokeWidth="1.4" />
              <line x1="22" y1="200" x2="22" y2="210" stroke="#102448" strokeWidth="1.4" />
            </g>

            <g ref={wheelFrontRef}>
              <circle cx="69" cy="205" r="10.5" fill="#102448" />
              <circle cx="69" cy="205" r="5" fill="#F7F7F4" />
              <line x1="64" y1="205" x2="74" y2="205" stroke="#102448" strokeWidth="1.4" />
              <line x1="69" y1="200" x2="69" y2="210" stroke="#102448" strokeWidth="1.4" />
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
};
