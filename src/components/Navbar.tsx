import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY } from "../data/companyData";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "why-us", label: "Why Us" },
  { id: "process", label: "Process" },
  { id: "projects", label: "Projects" },
  { id: "gallery", label: "Gallery" },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section observer
  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((n) => n.id), "commitment", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0A1830]/92 backdrop-blur-md border-b border-white/10 py-3.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#0A1830]/80 via-[#0A1830]/35 to-transparent border-b border-white/0 py-5"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setActiveId("");
            }}
            aria-label="D&D SERVICES Home"
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D7A94B]"
          >
            <BrandLogo variant="light" compact={scrolled} />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className={`relative py-1.5 text-[12px] font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/72 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#E66B13] origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={COMPANY.phoneHref}
              className="hidden xl:inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-white/72 hover:text-[#D7A94B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D7A94B]" />
              {COMPANY.phoneDisplay}
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="btn-sweep btn-sweep-orange inline-flex items-center gap-2 bg-[#E66B13] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-white transition-colors"
            >
              Contact Us
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-white/25 text-white hover:border-[#E66B13] hover:text-[#E66B13] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Architectural Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] bg-[#0A1830] arch-grid-dark flex flex-col justify-between px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <BrandLogo variant="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-white hover:border-[#E66B13]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-auto py-8">
              <ul className="space-y-2 border-t border-white/10 pt-6">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.06 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(item.id);
                      }}
                      className="group flex items-baseline justify-between py-2.5 border-b border-white/10"
                    >
                      <span className="font-serif text-3xl sm:text-4xl text-[#F7F7F4] group-hover:text-[#D7A94B] transition-colors">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-[#E66B13]">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.45 }}
                className="mt-8"
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("contact");
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E66B13] py-4 text-xs font-semibold tracking-[0.22em] uppercase text-white"
                >
                  Contact Us
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            </nav>

            <div className="border-t border-white/10 pt-5 flex flex-col gap-2 text-xs text-white/65">
              <p className="font-mono tracking-[0.12em] text-[#D7A94B]">
                {COMPANY.locationShort.toUpperCase()}
              </p>
              <a href={COMPANY.phoneHref} className="hover:text-white">
                {COMPANY.phoneDisplay}
              </a>
              <a href={COMPANY.emailHref} className="hover:text-white break-all">
                {COMPANY.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
