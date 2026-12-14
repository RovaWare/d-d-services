import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/**
 * D&D SERVICES — Official Brand Mark (recreated as SVG)
 * Tower crane over a blue-to-orange gradient building "D" with
 * "D&D SERVICES" wordmark and "BUILDING DREAMS INTO REALITY" tagline.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "light",
  compact = false,
  className = "",
}) => {
  const isLight = variant === "light";
  const primary = isLight ? "#F7F7F4" : "#102448";
  const sub = isLight ? "rgba(247,247,244,0.62)" : "rgba(32,38,51,0.6)";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official Crane + Building "D" Mark */}
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="dd-building-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E6FB7" />
            <stop offset="100%" stopColor="#102448" />
          </linearGradient>
          <linearGradient id="dd-building-orange" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F59A3C" />
            <stop offset="100%" stopColor="#E66B13" />
          </linearGradient>
        </defs>

        {/* Tower Crane — mast */}
        <path d="M13 6V34" stroke="#E66B13" strokeWidth="1.6" />
        {/* Crane — jib */}
        <path d="M6 8.5H40" stroke="#E66B13" strokeWidth="1.6" />
        {/* Crane — counter-jib & counterweight */}
        <path d="M6 8.5L13 6" stroke="#E66B13" strokeWidth="1.2" />
        <rect x="4" y="7" width="3" height="4" fill="#E66B13" />
        {/* Crane — tie bars */}
        <path d="M13 6L36 8.5" stroke="#E66B13" strokeWidth="0.7" strokeDasharray="2 1.5" />
        {/* Crane — hook line & hook */}
        <path d="M36 8.5V16" stroke="#E66B13" strokeWidth="1" />
        <path d="M34.2 16.5C34.2 18.6 37.8 18.6 37.8 16.5" stroke="#E66B13" strokeWidth="1.1" />

        {/* Building "D" — left glass tower (blue gradient) */}
        <path d="M16 34V18L26 14V34H16Z" fill="url(#dd-building-blue)" />
        {/* Building "D" — right tower (orange gradient) */}
        <path d="M26 34V14L36 18V34H26Z" fill="url(#dd-building-orange)" />
        {/* Window grid lines */}
        <path d="M19 21H23M19 25H23M19 29H23" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" />
        <path d="M29 21H33M29 25H33M29 29H33" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" />
        {/* Ground datum */}
        <path d="M12 34H40" stroke="#D7A94B" strokeWidth="1.4" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className="font-sans text-[15px] sm:text-[16px] font-bold tracking-[0.18em] uppercase"
          style={{ color: primary }}
        >
          D&amp;D <span className="font-light">SERVICES</span>
        </span>
        {!compact && (
          <span
            className="mt-1 font-sans text-[8.5px] font-semibold tracking-[0.3em] uppercase"
            style={{ color: "#E66B13" }}
          >
            Building Dreams Into Reality
          </span>
        )}
        {compact && (
          <span
            className="mt-0.5 font-mono text-[8px] tracking-[0.2em] uppercase"
            style={{ color: sub }}
          >
            Indore · MP
          </span>
        )}
      </span>
    </span>
  );
};
