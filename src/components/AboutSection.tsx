import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_PARAGRAPHS, COMPANY, EDITORIAL_MEDIA, STATS, type StatItem } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AnimatedCounter: React.FC<{ stat: StatItem; delay: number }> = ({ stat, delay }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(prefersReduced ? stat.value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(stat.value);
      return;
    }
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: stat.value,
      duration: 1.5,
      delay,
      ease: "power3.out",
      onUpdate: () => setDisplay(Math.round(obj.val)),
    });
    return () => {
      tween.kill();
    };
  }, [inView, stat.value, delay, prefersReduced]);

  return (
    <div ref={ref} className="pt-6 sm:pt-0 sm:pl-6 first:pt-0 first:pl-0">
      <div className="font-serif text-[3rem] sm:text-[3.5rem] lg:text-[4rem] font-medium leading-none text-[#102448] tabular-nums">
        {display}
        <span className="text-[#E66B13]">{stat.suffix}</span>
      </div>
      <p className="mt-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#102448]">
        {stat.label}
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-[#202633]/65">
        {stat.detail}
      </p>
    </div>
  );
};

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      const img = imageWrapRef.current?.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F7F7F4] pt-16 sm:pt-24 lg:pt-28 pb-24 sm:pb-32 lg:pb-36 overflow-hidden"
    >
      {/* Subtle vertical architectural datum line */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-12 top-0 bottom-0 w-px bg-[#102448]/[0.07]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Architectural Construction Plate */}
          <div className="lg:col-span-5 relative">
            <motion.div
              ref={imageWrapRef}
              initial={{ clipPath: "inset(12% 0% 0% 0%)", opacity: 0 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.05, ease: EASE }}
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#102448]/10 shadow-[0_24px_60px_-24px_rgba(16,36,72,0.25)]"
            >
              <img
                src={EDITORIAL_MEDIA.aboutPortrait}
                alt="Architectural concrete facade showcasing disciplined structural geometry"
                loading="lazy"
                className="w-full h-full object-cover will-change-transform"
              />
              {/* Subtle corner architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-white/25"
              />
            </motion.div>

            {/* Offset Architectural Caption Plate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.75, delay: 0.25, ease: EASE }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 lg:-right-10 bg-[#102448] text-[#F7F7F4] p-6 sm:p-7 max-w-[290px] border-l-2 border-[#E66B13] shadow-[0_20px_50px_-20px_rgba(10,24,48,0.5)]"
            >
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#D7A94B]">
                Indore, Madhya Pradesh
              </p>
              <p className="mt-2 font-serif text-2xl leading-snug">
                Civil Engineering &amp; Turnkey Execution
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-white/55">
                {COMPANY.coordinates}
              </p>
            </motion.div>
          </div>

          {/* Right Column — Editorial Narrative & Animated Statistics */}
          <div className="lg:col-span-7 lg:pl-6">
            <SectionHeading
              index="01"
              eyebrow="About D&D Services"
              title={"Building with Purpose.\nDelivering with Excellence."}
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
              className="mt-8 space-y-5 text-[16px] leading-[1.85] text-[#202633]/82 max-w-2xl"
            >
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>
                  {idx === 0 ? (
                    <>
                      <strong className="font-semibold text-[#102448]">D&amp;D SERVICES</strong>
                      {paragraph.replace("D&D SERVICES", "")}
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </motion.div>

            {/* Statement Pull Quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.25, ease: EASE }}
              className="mt-10 pl-6 sm:pl-7 border-l-2 border-[#D7A94B] max-w-2xl"
            >
              <p className="font-serif italic text-[1.5rem] sm:text-[1.85rem] leading-[1.35] text-[#102448]">
                &ldquo;{COMPANY.aboutStatement}&rdquo;
              </p>
            </motion.blockquote>

            {/* Animated Statistics Strip */}
            <div className="mt-12 pt-10 border-t border-[#102448]/15 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#102448]/12">
              {STATS.map((stat, idx) => (
                <AnimatedCounter key={stat.label} stat={stat} delay={idx * 0.12} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
