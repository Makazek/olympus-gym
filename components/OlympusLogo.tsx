interface Props {
  className?: string;
}

export default function OlympusLogoSVG({ className }: Props) {
  return (
    <svg
      viewBox="0 0 210 52"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Olympus Gym & Fitness"
    >
      {/* Greek temple pediment */}
      <polygon points="16,0 0,15 32,15" fill="#D4A017" />
      {/* Frieze */}
      <rect x="0" y="15" width="32" height="3.5" fill="#D4A017" opacity="0.85" />
      {/* Three columns */}
      <rect x="1.5" y="18.5" width="6" height="22" fill="#D4A017" rx="1" />
      <rect x="13" y="18.5" width="6" height="22" fill="#D4A017" rx="1" />
      <rect x="24.5" y="18.5" width="6" height="22" fill="#D4A017" rx="1" />
      {/* Stylobate */}
      <rect x="0" y="40.5" width="32" height="3" fill="#D4A017" opacity="0.7" rx="0.5" />
      <rect x="0" y="43.5" width="32" height="2" fill="#D4A017" opacity="0.35" rx="0.5" />

      {/* Vertical separator */}
      <rect x="42" y="6" width="0.8" height="40" fill="#D4A017" opacity="0.25" />

      {/* OLYMPUS */}
      <text
        x="52"
        y="33"
        fontFamily="'Bebas Neue', 'Arial Narrow', sans-serif"
        fontSize="28"
        fill="white"
        letterSpacing="5"
      >
        OLYMPUS
      </text>
      {/* GYM & FITNESS */}
      <text
        x="54"
        y="45"
        fontFamily="Arial, sans-serif"
        fontSize="7.5"
        fill="#D4A017"
        letterSpacing="4"
        fontWeight="700"
      >
        GYM &amp; FITNESS
      </text>
    </svg>
  );
}
