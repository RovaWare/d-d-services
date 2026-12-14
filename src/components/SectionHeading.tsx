import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  subtitle,
  theme = "light",
  align = "left",
  className = "",
}) => {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  // Split title cleanly on sentence periods or newline for architectural line reveal
  const lines = title.includes("\n")
    ? title.split("\n")
    : title.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [title];

  return (
    <div className={`${isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl"} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`inline-flex items-center gap-3 mb-5 ${isCenter ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-[#E66B13]" />
        {index && (
          <span
            className={`font-mono text-[11px] tracking-[0.2em] ${
              isDark ? "text-[#D7A94B]" : "text-[#E66B13]"
            }`}
          >
            {index}
          </span>
        )}
        <span
          className={`font-sans text-[11px] font-semibold tracking-[0.26em] uppercase ${
            isDark ? "text-[#F7F7F4]/75" : "text-[#102448]/75"
          }`}
        >
          {eyebrow}
        </span>
      </motion.div>

      <h2
        className={`font-serif text-[2.25rem] sm:text-[3rem] lg:text-[3.65rem] font-medium leading-[1.06] tracking-[-0.015em] ${
          isDark ? "text-[#F7F7F4]" : "text-[#102448]"
        }`}
      >
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: "105%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className={`mt-5 text-[15px] sm:text-[16px] leading-[1.75] ${
            isDark ? "text-[#F7F7F4]/72" : "text-[#202633]/75"
          } ${isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
