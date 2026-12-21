import { BRAND_THEME } from "@/lib/company";

/**
 * Architectural M Monogram ("Μονόλιθος Μ") for ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ.
 */
export default function LogoMark({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "w-10 h-10" : "w-11 h-11";
  const svgDim = size === "sm" ? 26 : 30;

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderColor: BRAND_THEME.accentSoftBorder,
      }}
      className={`${dim} rounded-xl border-2 shadow-xs flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <svg
        width={svgDim}
        height={svgDim}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left & Right structural concrete pillars */}
        <rect x="16" y="20" width="20" height="80" rx="4" fill="#0f172a" />
        <rect x="84" y="20" width="20" height="80" rx="4" fill="#334155" />
        {/* Center engineering V-truss forming the architectural M */}
        <polygon points="16,20 36,20 60,56 84,20 104,20 60,82" fill={BRAND_THEME.accentHex} />
        {/* Precision baseline */}
        <rect x="16" y="104" width="88" height="4" rx="2" fill={BRAND_THEME.accentHex} opacity="0.85" />
      </svg>
    </div>
  );
}
