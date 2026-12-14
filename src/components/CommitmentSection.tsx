import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMMITMENT_PARAGRAPHS, COMMITMENT_PILLARS, COMPANY, EDITORIAL_MEDIA } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CommitmentSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bannerImgRef = useRef<HTMLImageElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      if (bannerImgRef.current) {
        gsap.fromTo(
          bannerImgRef.current,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 8,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: bannerImgRef.current,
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
      id="commitment"
      ref={sectionRef}
      className="relative bg-[#F7F7F4] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              index="06"
              eyebrow="Our Commitment"
              title={"Built on Trust.\nDefined by Quality.\nDelivered with Integrity."}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="lg:col-span-6 lg:pt-10 space-y-5 text-[16px] leading-[1.85] text-[#202633]/80"
          >
            {COMMITMENT_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>
                {idx === 0 ? (
                  <>
                    {paragraph.split("D&D SERVICES")[0]}
                    <strong className="font-semibold text-[#102448]">D&amp;D SERVICES</strong>
                    {paragraph.split("D&D SERVICES")[1]}
                  </>
                ) : (
                  paragraph
                )}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Four Commitment Pillars */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#102448]/12 border border-[#102448]/12">
          {COMMITMENT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
              className="bg-[#F7F7F4] p-7 sm:p-8 flex flex-col"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#E66B13]">
                {pillar.code}
              </span>
              <h3 className="mt-4 font-serif text-[1.6rem] font-medium leading-tight text-[#102448]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.75] text-[#202633]/72">
                {pillar.text}
              </p>
              <div className="mt-auto pt-6">
                <span className="block h-px w-8 bg-[#D7A94B]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Wide Architectural Feature Banner with Highlighted Quote */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mt-16 lg:mt-20 overflow-hidden bg-[#102448] min-h-[340px] sm:min-h-[420px] flex items-center justify-center px-6 sm:px-14 py-16 sm:py-24"
        >
          <img
            ref={bannerImgRef}
            src={EDITORIAL_MEDIA.commitmentWide}
            alt="Minimalist architectural concrete geometry bathed in crisp sunlight and shadow"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-35 will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A1830]/88 via-[#102448]/78 to-[#0A1830]/88"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-6 border border-[#D7A94B]/30"
          />

          <div className="relative z-10 max-w-4xl text-center">
            <span className="inline-block font-mono text-[10px] tracking-[0.28em] uppercase text-[#D7A94B] mb-5">
              Our Promise
            </span>
            <blockquote className="font-serif italic text-[2rem] sm:text-[2.85rem] lg:text-[3.4rem] font-normal leading-[1.18] text-[#F7F7F4]">
              &ldquo;{COMPANY.commitmentQuote}&rdquo;
            </blockquote>
            <div className="mt-7 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#E66B13]" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.24em] uppercase text-white/75">
                {COMPANY.name} · Indore
              </span>
              <span className="h-px w-8 bg-[#E66B13]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
