import React from "react";
import { motion } from "framer-motion";
import { COMPANY, WHY_PILLARS } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const WhyUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative bg-[#102448] text-[#F7F7F4] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 arch-grid-dark opacity-60" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="03"
          eyebrow="Why D&D Services"
          title={"A Partner You Can Trust.\nA Standard You Can Rely On."}
          subtitle="Five foundational principles that guide every drawing review, concrete pour, consultant meeting, and finished handover."
          theme="dark"
        />

        {/* Five Alternating Editorial Sections */}
        <div className="mt-16 lg:mt-24 border-t border-white/12">
          {WHY_PILLARS.map((pillar, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 sm:py-16 border-b border-white/12"
              >
                {/* Monumental Outlined Numeral */}
                <div
                  className={`lg:col-span-2 ${
                    isEven ? "lg:order-3 lg:text-right" : "lg:order-1"
                  }`}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                    className="numeral-outline block text-[4.5rem] sm:text-[6rem] lg:text-[6.75rem] font-medium select-none"
                  >
                    {pillar.index}
                  </motion.span>
                </div>

                {/* Editorial Copy */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2 lg:pl-6" : "lg:order-2 lg:pr-6"
                  }`}
                >
                  <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#D7A94B]">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-[2rem] sm:text-[2.5rem] font-medium leading-[1.12] text-[#F7F7F4]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#F7F7F4]/74 max-w-xl">
                    {pillar.description}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.16em] uppercase text-[#E6C67C]">
                    <span className="h-px w-6 bg-[#E66B13]" />
                    {pillar.highlight}
                  </div>
                </div>

                {/* Architectural Visual Plate */}
                <div
                  className={`lg:col-span-4 ${
                    isEven ? "lg:order-1" : "lg:order-3"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/12 bg-[#0A1830]">
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-88 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#102448]/20 group-hover:bg-transparent transition-colors duration-500"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Closing Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="mt-20 lg:mt-24 text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <span className="h-px w-10 bg-[#D7A94B]/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#E66B13]" />
            <span className="h-px w-10 bg-[#D7A94B]/60" />
          </div>
          <p className="font-serif italic text-[1.9rem] sm:text-[2.6rem] lg:text-[3.1rem] leading-[1.2] text-[#F7F7F4]">
            &ldquo;{COMPANY.whyClosingStatement}&rdquo;
          </p>
          <p className="mt-5 font-sans text-[11px] font-semibold tracking-[0.28em] uppercase text-white/60">
            {COMPANY.sectors}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
