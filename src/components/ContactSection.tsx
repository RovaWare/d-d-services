import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from "lucide-react";
import { COMPANY } from "../data/companyData";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PROJECT_TYPES = [
  "Luxury Residence / Villa / Farmhouse",
  "Hospitality / Hotel / Restaurant",
  "Commercial Showroom / Retail",
  "STP / Water-Retaining Infrastructure",
  "PEB Structure / Warehouse / Industrial",
  "Township / Boundary Wall / Civil Works",
  "Renovation / Specialized Civil Work",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  message: string;
}

interface ContactSectionProps {
  prefillProject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefillProject }) => {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    projectType: PROJECT_TYPES[0],
    location: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefillProject) return;
    setForm((prev) => ({
      ...prev,
      message: `Hello D&D SERVICES, I would like to discuss a project similar to "${prefillProject}" and request a site visit and estimation.`,
    }));
    setSubmitted(false);
  }, [prefillProject]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10) {
      next.phone = "Please enter a valid phone number.";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Please share a brief overview of your project.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildSummaryText = () =>
    [
      `Project Enquiry — ${COMPANY.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Project Type: ${form.projectType}`,
      form.location ? `Site Location: ${form.location}` : null,
      `Details: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const whatsappFilledHref = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    buildSummaryText()
  )}`;
  const emailFilledHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Project Enquiry: ${form.projectType} — ${form.name}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#102448] text-[#F7F7F4] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 arch-grid-dark opacity-50" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-4xl mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#E66B13]" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#D7A94B]">08</span>
            <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-white/75">
              Start a Conversation
            </span>
          </div>
          <h2 className="font-serif text-[2.4rem] sm:text-[3.4rem] lg:text-[4.25rem] font-medium leading-[1.04] tracking-[0.01em] uppercase text-[#F7F7F4]">
            Let&rsquo;s Build Something Exceptional
          </h2>
          <p className="mt-4 font-serif italic text-[1.4rem] sm:text-[1.75rem] text-[#E6C67C]">
            Your Vision. Our Expertise. A Legacy Built Together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column — Direct Contact Details & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-5 space-y-8"
          >
            <p className="text-[15.5px] leading-[1.8] text-white/76 border-l-2 border-[#E66B13] pl-5">
              {COMPANY.contactCta}
            </p>
            <p className="text-[14px] leading-[1.75] text-white/60 italic">
              {COMPANY.contactCardLine}
            </p>

            {/* Contact Dossier */}
            <div className="border-t border-white/15 divide-y divide-white/12">
              <div className="py-5 flex items-start gap-4">
                <User className="w-4 h-4 text-[#D7A94B] mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50">
                    Contact Person
                  </p>
                  <p className="mt-1 font-serif text-[1.45rem] text-white">
                    {COMPANY.contactPerson}
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-4 h-4 text-[#E66B13] mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50">
                    Phone (Click to Call)
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-1 inline-block font-mono text-[16px] tracking-[0.06em] text-white hover:text-[#D7A94B] transition-colors"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail className="w-4 h-4 text-[#D7A94B] mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50">
                    Email
                  </p>
                  <a
                    href={COMPANY.emailHref}
                    className="mt-1 inline-block text-[15px] text-white hover:text-[#D7A94B] transition-colors break-all"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[#E66B13] mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50">
                    Office Address
                  </p>
                  <address className="mt-1 not-italic text-[15px] leading-[1.7] text-white/90">
                    {COMPANY.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={COMPANY.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#D7A94B] hover:text-[#E66B13] transition-colors"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#1F8A4C] hover:bg-[#19723E] px-5 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 border border-white/25 hover:border-[#D7A94B] hover:text-[#D7A94B] px-5 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Directly
              </a>
            </div>
          </motion.div>

          {/* Right Column — Professional Project Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="lg:col-span-7 bg-[#F7F7F4] text-[#202633] p-7 sm:p-10 lg:p-12 border-t-2 border-[#E66B13] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-baseline justify-between gap-4 pb-6 mb-8 border-b border-[#102448]/12">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E66B13]">
                  Project Enquiry Form
                </p>
                <h3 className="mt-1 font-serif text-[1.9rem] sm:text-[2.2rem] font-medium text-[#102448]">
                  Request a Site Visit &amp; Estimation
                </h3>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.18em] uppercase text-[#102448]/45">
                Free Estimate
              </span>
            </div>

            {submitted ? (
              <div className="py-8 space-y-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#102448] text-[#D7A94B]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-3xl text-[#102448]">
                    Thank you, {form.name}.
                  </h4>
                  <p className="mt-2 text-[15px] leading-[1.75] text-[#202633]/78 max-w-lg">
                    Your enquiry summary is ready. Send it directly to{" "}
                    <strong className="text-[#102448]">{COMPANY.contactPerson}</strong> via
                    WhatsApp or Email for the fastest response on your site visit and free
                    estimation.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <a
                    href={whatsappFilledHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#1F8A4C] hover:bg-[#19723E] px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </a>
                  <a
                    href={emailFilledHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#102448] hover:bg-[#E66B13] px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      phone: "",
                      email: "",
                      projectType: PROJECT_TYPES[0],
                      location: "",
                      message: "",
                    });
                  }}
                  className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/60 hover:text-[#E66B13] underline underline-offset-4"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/70 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Your full name"
                      className={`w-full bg-white border px-4 py-3 text-[14px] text-[#102448] placeholder:text-[#202633]/35 focus:outline-none transition-colors ${
                        errors.name
                          ? "border-red-600"
                          : "border-[#102448]/18 focus:border-[#E66B13]"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[12px] text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/70 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className={`w-full bg-white border px-4 py-3 text-[14px] text-[#102448] placeholder:text-[#202633]/35 focus:outline-none transition-colors ${
                        errors.phone
                          ? "border-red-600"
                          : "border-[#102448]/18 focus:border-[#E66B13]"
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12px] text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/70 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="name@example.com"
                      className={`w-full bg-white border px-4 py-3 text-[14px] text-[#102448] placeholder:text-[#202633]/35 focus:outline-none transition-colors ${
                        errors.email
                          ? "border-red-600"
                          : "border-[#102448]/18 focus:border-[#E66B13]"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[12px] text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/70 mb-2"
                    >
                      Project Location
                    </label>
                    <input
                      id="enquiry-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => updateField("location", e.target.value)}
                      placeholder="e.g., AB Bypass, Indore"
                      className="w-full bg-white border border-[#102448]/18 focus:border-[#E66B13] px-4 py-3 text-[14px] text-[#102448] placeholder:text-[#202633]/35 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-type"
                    className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/70 mb-2"
                  >
                    Project Category
                  </label>
                  <select
                    id="enquiry-type"
                    value={form.projectType}
                    onChange={(e) => updateField("projectType", e.target.value)}
                    className="w-full bg-white border border-[#102448]/18 focus:border-[#E66B13] px-4 py-3 text-[14px] text-[#102448] focus:outline-none transition-colors"
                  >
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#102448]/70 mb-2"
                  >
                    Project Brief / Scope *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Share approximate plot area, project type, drawings status, or preferred timeline..."
                    className={`w-full bg-white border px-4 py-3 text-[14px] text-[#102448] placeholder:text-[#202633]/35 focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? "border-red-600"
                        : "border-[#102448]/18 focus:border-[#E66B13]"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[12px] text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="btn-sweep btn-sweep-orange inline-flex items-center justify-center gap-2.5 bg-[#E66B13] px-8 py-4 text-[11px] font-semibold tracking-[0.22em] uppercase text-white"
                  >
                    Submit Project Enquiry
                    <Send className="w-3.5 h-3.5" />
                  </button>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#202633]/55">
                    Direct dispatch via WhatsApp or Email
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
