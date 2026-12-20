import { BRAND_THEME } from "@/lib/company";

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
        <polygon points="60,12 104,36 60,60 16,36" fill={BRAND_THEME.accentHex} />
        <polygon points="16,44 56,66 56,108 16,86" fill="#0f172a" />
        <polygon points="104,44 64,66 64,108 104,86" fill="#334155" />
        <polygon points="28,60 44,69 44,90 28,81" fill="#ffffff" />
        <polygon points="76,69 92,60 92,81 76,90" fill={BRAND_THEME.accentSoftBorder} />
      </svg>
    </div>
  );
}
