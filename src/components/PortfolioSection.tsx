import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  UserCheck,
  X,
} from "lucide-react";
import { PROJECTS, type Project, type ProjectCategory } from "../data/companyData";
import { SectionHeading } from "./SectionHeading";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Residential",
  "Hospitality",
  "Commercial & Retail",
  "Infrastructure",
  "Industrial & PEB",
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PortfolioSectionProps {
  onEnquireProject: (projectTitle: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onEnquireProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Lock body scroll and support Escape / Arrow navigation when modal is open
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
      if (e.key === "ArrowRight") {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      }
      if (e.key === "ArrowLeft") {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  const stepProject = (delta: number) => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    setSelectedProject(PROJECTS[(idx + delta + PROJECTS.length) % PROJECTS.length]);
  };

  return (
    <section
      id="projects"
      className="relative bg-[#EFF1F5] py-24 sm:py-32 lg:py-36 border-t border-[#102448]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <SectionHeading
            index="05"
            eyebrow="Project Portfolio"
            title="A Legacy of Diverse Execution."
            subtitle="Eight signature commissions spanning luxury residences, hospitality landmarks, retail showrooms, civic STP infrastructure, townships, eco-tourism, and PEB industrial facilities."
          />
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#102448]/55 self-start lg:self-end">
            Showing {String(filtered.length).padStart(2, "0")} of 08 Projects
          </p>
        </div>

        {/* Category Filter Rail */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar border-b border-[#102448]/15 mb-12"
        >
          {CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            const count =
              cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative shrink-0 pb-4 text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                  isActive ? "text-[#102448]" : "text-[#102448]/50 hover:text-[#102448]/85"
                }`}
              >
                {cat}
                <span className="ml-1.5 font-mono text-[10px] text-[#E66B13]">
                  ({count})
                </span>
                {isActive && (
                  <motion.span
                    layoutId="portfolio-tab-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E66B13]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isLead = activeCategory === "All" && project.featured;
              const colSpan = isLead ? "lg:col-span-6" : "lg:col-span-4";
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25), ease: EASE }}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${project.title} — ${project.subtitle}`}
                  className={`group relative ${colSpan} bg-[#F7F7F4] border border-[#102448]/10 flex flex-col overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E66B13] transition-shadow duration-500 hover:shadow-[0_26px_60px_-24px_rgba(16,36,72,0.26)]`}
                >
                  {/* Project Photograph */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#102448] ${
                      isLead ? "aspect-[16/10]" : "aspect-[16/11]"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A1830]/75 via-[#0A1830]/10 to-transparent opacity-85 group-hover:opacity-65 transition-opacity duration-500"
                    />

                    {/* Category & Index */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="bg-[#0A1830]/82 backdrop-blur-sm border border-white/15 px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#F7F7F4]">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.16em] text-[#D7A94B] bg-[#0A1830]/75 px-2.5 py-1 border border-white/10">
                        {project.index}
                      </span>
                    </div>

                    {/* Hover View Prompt */}
                    <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#E66B13] px-3.5 py-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-white translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      View Details
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Editorial Metadata */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#E66B13]">
                      {project.subtitle}
                    </p>
                    <h3
                      className={`mt-1.5 font-serif font-medium leading-[1.12] text-[#102448] group-hover:text-[#E66B13] transition-colors ${
                        isLead ? "text-[1.95rem] sm:text-[2.3rem]" : "text-[1.6rem] sm:text-[1.75rem]"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-3 text-[14px] leading-[1.7] text-[#202633]/72 line-clamp-2">
                      {project.summary}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="border-t border-[#102448]/10 pt-4 flex flex-col gap-1.5 text-[12px] text-[#102448]/72">
                        <span className="inline-flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#D7A94B] shrink-0" />
                          <span className="truncate">{project.location}</span>
                        </span>
                        {project.architect && (
                          <span className="inline-flex items-center gap-2">
                            <Compass className="w-3.5 h-3.5 text-[#E66B13] shrink-0" />
                            <span className="truncate">Architect: {project.architect}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 font-mono text-[10px] tracking-[0.12em] text-[#202633]/50">
          * Project photographs recreated to match the company profile plates. Original site photographs can be dropped in 1:1 via <span className="text-[#102448]/75">src/data/companyData.ts</span>.
        </p>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-[#0A1830]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#F7F7F4] text-[#202633] shadow-2xl border border-white/10"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#0A1830]/85 text-white flex items-center justify-center border border-white/20 hover:bg-[#E66B13] hover:border-[#E66B13] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Hero Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#102448]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1830]/80 via-[#0A1830]/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-16 sm:bottom-8 sm:left-10">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#D7A94B]">
                      PROJECT {selectedProject.index} / 08
                    </span>
                    <span className="h-px w-5 bg-white/30" />
                    <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/90">
                      {selectedProject.category}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-serif text-[2.2rem] sm:text-[3rem] font-medium leading-[1.06] text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-sans text-sm tracking-[0.12em] uppercase text-[#E6C67C]">
                    {selectedProject.subtitle}
                  </p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13] mb-3">
                    Project Overview
                  </p>
                  <p className="text-[15.5px] leading-[1.85] text-[#202633]/82">
                    {selectedProject.description}
                  </p>

                  <div className="mt-8">
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#102448]/60 mb-3">
                      Key Execution Scope
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.scope.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 border border-[#102448]/12 bg-white px-3.5 py-2.5 text-[13px] text-[#102448]"
                        >
                          <span className="w-1.5 h-1.5 bg-[#E66B13] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between bg-[#EFF1F5] border border-[#102448]/10 p-6 sm:p-7">
                  <div className="space-y-5">
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#102448]/60 border-b border-[#102448]/12 pb-3">
                      Project Dossier
                    </p>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#E66B13] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#202633]/55">
                          Location
                        </p>
                        <p className="mt-0.5 text-[14px] font-medium text-[#102448]">
                          {selectedProject.location}
                        </p>
                      </div>
                    </div>

                    {selectedProject.architect && (
                      <div className="flex items-start gap-3">
                        <Compass className="w-4 h-4 text-[#D7A94B] mt-0.5 shrink-0" />
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#202633]/55">
                            Architect
                          </p>
                          <p className="mt-0.5 text-[14px] font-medium text-[#102448]">
                            {selectedProject.architect}
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedProject.clientOrAuthority && (
                      <div className="flex items-start gap-3">
                        <UserCheck className="w-4 h-4 text-[#D7A94B] mt-0.5 shrink-0" />
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#202633]/55">
                            Client / Authority
                          </p>
                          <p className="mt-0.5 text-[14px] font-medium text-[#102448]">
                            {selectedProject.clientOrAuthority}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const title = `${selectedProject.title} — ${selectedProject.subtitle}`;
                      setSelectedProject(null);
                      onEnquireProject(title);
                    }}
                    className="mt-8 w-full btn-sweep btn-sweep-orange inline-flex items-center justify-center gap-2 bg-[#E66B13] px-5 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-white"
                  >
                    Enquire About Similar Project
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Prev / Next Footer */}
              <div className="border-t border-[#102448]/12 px-6 sm:px-10 py-4 bg-white flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#102448] hover:text-[#E66B13] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous Project
                </button>
                <span className="font-mono text-[11px] text-[#102448]/50">
                  {selectedProject.index} / 08
                </span>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#102448] hover:text-[#E66B13] transition-colors"
                >
                  Next Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
