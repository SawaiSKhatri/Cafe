interface BrandMarkProps {
  className?: string;
  tone?: "gold" | "dark";
}

export default function BrandMark({
  className = "h-10 w-10",
  tone = "gold",
}: BrandMarkProps) {
  const strokeColor = tone === "gold" ? "#C89B62" : "#211B17";

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.3"
      />
      <circle
        cx="24"
        cy="24"
        r="14"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      <path
        d="M17.5 15.5V32.5M30.5 15.5V32.5M17.5 24H30.5"
        stroke={strokeColor}
        strokeWidth="1.55"
        strokeLinecap="square"
      />
      <circle cx="24" cy="11.2" r="1.35" fill={strokeColor} />
    </svg>
  );
}
