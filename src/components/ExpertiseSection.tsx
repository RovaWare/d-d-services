import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERTISE_SERVICES } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ExpertiseSection: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="expertise"
      className="relative bg-[#EFF1F5] py-24 sm:py-32 lg:py-36 border-t border-[#102448]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <SectionHeading
            index="02"
            eyebrow="Our Expertise"
            title={"Four Disciplines.\nOne Standard of Craft."}
            subtitle="From bespoke private residences to water-retaining civic infrastructure, every project receives dedicated engineering rigor and architectural sensitivity."
          />
          <motion.button
            type="button"
            onClick={scrollToContact}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="self-start lg:self-end group inline-flex items-center gap-2.5 border-b border-[#102448]/40 pb-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#102448] hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
          >
            Request a Site Consultation
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* 2x2 Architectural Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {EXPERTISE_SERVICES.map((service, idx) => (
            <motion.article
              key={service.index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (idx % 2) * 0.12, ease: EASE }}
              className="group relative bg-[#F7F7F4] border border-[#102448]/10 flex flex-col overflow-hidden transition-shadow duration-500 hover:shadow-[0_24px_60px_-24px_rgba(16,36,72,0.22)]"
            >
              {/* Image Frame with Mask Reveal & Hover Zoom */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102448]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A1830]/65 via-[#0A1830]/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"
                />

                {/* Top-left architectural index badge */}
                <div className="absolute top-5 left-5 flex items-center gap-2.5 bg-[#0A1830]/82 backdrop-blur-sm px-3.5 py-1.5 border border-white/15">
                  <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D7A94B]">
                    {service.index}
                  </span>
                  <span className="h-3 w-px bg-white/25" />
                  <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/90">
                    {service.shortTitle}
                  </span>
                </div>

                {/* Bottom orange reveal hairline */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E66B13] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>

              {/* Editorial Content */}
              <div className="p-7 sm:p-9 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-[1.8rem] sm:text-[2.1rem] font-medium leading-[1.12] text-[#102448] group-hover:text-[#E66B13] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs text-[#102448]/35 mt-2 shrink-0">
                    /{service.index}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-[1.75] text-[#202633]/76">
                  {service.description}
                </p>

                {/* Scope Tags */}
                <div className="mt-auto pt-7">
                  <div className="border-t border-[#102448]/10 pt-5 flex flex-wrap gap-x-5 gap-y-2">
                    {service.scope.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.1em] uppercase text-[#102448]/75"
                      >
                        <span className="w-1 h-1 bg-[#D7A94B]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
