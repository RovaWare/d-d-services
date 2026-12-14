import React from "react";
import { ArrowUp } from "lucide-react";
import { COMPANY } from "../data/companyData";
import { BrandLogo } from "./BrandLogo";

const FOOTER_LINKS = [
  { id: "about", label: "About Us" },
  { id: "expertise", label: "Our Expertise" },
  { id: "why-us", label: "Why D&D" },
  { id: "process", label: "Process" },
  { id: "projects", label: "Portfolio" },
  { id: "gallery", label: "Gallery" },
  { id: "commitment", label: "Commitment" },
  { id: "contact", label: "Contact" },
];

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A1830] text-[#F7F7F4] border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-5 text-[14px] leading-[1.8] text-white/62 max-w-sm">
              Established civil construction and project execution firm based in Indore, Madhya
              Pradesh. Over 12 years of disciplined delivery across residential, commercial,
              hospitality, and infrastructure development.
            </p>
            <p className="mt-5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#D7A94B]">
              {COMPANY.coordinates}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13] mb-5">
              Navigation
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-[13px] text-white/68 hover:text-[#D7A94B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13] mb-5">
              Indore Office
            </p>
            <div className="space-y-3 text-[13.5px] text-white/72">
              <p className="text-white font-medium">{COMPANY.contactPerson}</p>
              <address className="not-italic leading-relaxed">
                {COMPANY.addressLines.join(" ")}
              </address>
              <p>
                <a href={COMPANY.phoneHref} className="font-mono hover:text-[#D7A94B] transition-colors">
                  {COMPANY.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={COMPANY.emailHref} className="hover:text-[#D7A94B] transition-colors break-all">
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-white/48">
          <p className="font-mono tracking-[0.12em]">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="tracking-[0.14em] uppercase">
            Precision in Execution &middot; Excellence in Engineering
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-white/65 hover:text-[#E66B13] transition-colors"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
