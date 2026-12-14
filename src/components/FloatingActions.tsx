import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "../data/companyData";

export const FloatingActions: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Quick contact actions"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-1.5 bg-[#0A1830]/95 backdrop-blur-md border border-[#D7A94B]/30 p-1.5 shadow-[0_18px_45px_-16px_rgba(10,24,48,0.65)]"
        >
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with D&D Services on WhatsApp"
            className="inline-flex items-center gap-2 bg-[#E66B13] hover:bg-[#c9580a] px-3.5 py-2.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-white transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <a
            href={COMPANY.phoneHref}
            aria-label={`Call ${COMPANY.phoneDisplay}`}
            title={`Call ${COMPANY.phoneDisplay}`}
            className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#F7F7F4]/85 hover:border-[#D7A94B] hover:text-[#D7A94B] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            title="Back to top"
            className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#F7F7F4]/75 hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
