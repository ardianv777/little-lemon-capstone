import React from "react";

export function LittleLemonLogo({ light = false }) {
  const textColor = light ? "#FFFFFF" : "#495E57";
  const boxStroke = light ? "#FFFFFF" : "#495E57";
  return (
    <svg
      width="190"
      height="46"
      viewBox="0 0 190 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Little Lemon Logo"
    >
      <rect
        x="2"
        y="3"
        width="34"
        height="40"
        rx="4"
        stroke={boxStroke}
        strokeWidth="2.5"
      />
      <path
        d="M19 10C14 14 11 19 11 25C11 31 14.5 35 19 35C23.5 35 27 31 27 25C27 19 24 14 19 10Z"
        fill="#F4CE14"
      />
      <path
        d="M19 10C22 8 25 8 27 10C25 12 22 12 19 10Z"
        fill="#495E57"
      />
      <text
        x="46"
        y="29"
        fill={textColor}
        fontFamily="Markazi Text, Georgia, serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="1.5"
      >
        LITTLE LEMON
      </text>
    </svg>
  );
}

export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 420 440"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Chef serving Mediterranean bruschetta platter at Little Lemon"
      className="hero-svg"
    >
      <defs>
        <linearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E3D38" />
          <stop offset="100%" stopColor="#1D2623" />
        </linearGradient>
      </defs>
      <rect width="420" height="440" rx="18" fill="url(#heroBg)" />
      {/* Serving slate */}
      <rect x="45" y="135" width="330" height="220" rx="14" fill="#111615" />
      <rect x="55" y="145" width="310" height="200" rx="10" fill="#1C2321" />
      {/* Bruschetta pieces */}
      <g transform="translate(80, 185)">
        <ellipse cx="42" cy="58" rx="36" ry="44" fill="#D9A05B" />
        <ellipse cx="42" cy="55" rx="30" ry="37" fill="#F2C88B" />
        <circle cx="34" cy="44" r="10" fill="#E04F33" />
        <circle cx="50" cy="58" r="11" fill="#E04F33" />
        <circle cx="38" cy="70" r="9" fill="#C93B22" />
        <ellipse cx="45" cy="40" rx="9" ry="5" fill="#4C8C4A" />
      </g>
      <g transform="translate(170, 180)">
        <ellipse cx="42" cy="58" rx="36" ry="44" fill="#D9A05B" />
        <ellipse cx="42" cy="55" rx="30" ry="37" fill="#F2C88B" />
        <circle cx="36" cy="46" r="11" fill="#E04F33" />
        <circle cx="48" cy="64" r="10" fill="#F4CE14" />
        <ellipse cx="42" cy="56" rx="11" ry="6" fill="#4C8C4A" />
      </g>
      <g transform="translate(260, 185)">
        <ellipse cx="42" cy="58" rx="36" ry="44" fill="#D9A05B" />
        <ellipse cx="42" cy="55" rx="30" ry="37" fill="#F2C88B" />
        <circle cx="44" cy="45" r="10" fill="#E04F33" />
        <circle cx="35" cy="62" r="10" fill="#E04F33" />
        <circle cx="50" cy="66" r="8" fill="#FFFDF7" />
        <ellipse cx="38" cy="42" rx="8" ry="4" fill="#4C8C4A" />
      </g>
      {/* Decorative Lemon & Herbs */}
      <circle cx="340" cy="80" r="34" fill="#F4CE14" opacity="0.92" />
      <path d="M340 46 Q356 32 372 46 Q356 60 340 46Z" fill="#749E66" />
      <text
        x="48"
        y="92"
        fill="#FBDABB"
        fontFamily="Karla, sans-serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="2"
      >
        CHEF&apos;S MEDITERRANEAN SELECTION
      </text>
      <text
        x="48"
        y="398"
        fill="#EDEFEE"
        fontFamily="Karla, sans-serif"
        fontSize="14"
      >
        Freshly prepared daily with locally sourced ingredients
      </text>
    </svg>
  );
}

export function DishIllustration({ type, alt }) {
  if (type === "greek-salad") {
    return (
      <svg
        viewBox="0 0 360 220"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={alt}
        className="card-svg"
      >
        <rect width="360" height="220" fill="#EFEAE2" />
        <circle cx="180" cy="112" r="86" fill="#FFFFFF" stroke="#DDD6CB" strokeWidth="4" />
        <circle cx="180" cy="112" r="72" fill="#77A353" />
        <circle cx="150" cy="95" r="16" fill="#D94B38" />
        <circle cx="208" cy="98" r="15" fill="#D94B38" />
        <circle cx="176" cy="136" r="16" fill="#D94B38" />
        <rect x="162" y="88" width="24" height="20" rx="3" fill="#FFFDF7" />
        <rect x="192" y="122" width="22" height="18" rx="3" fill="#FFFDF7" />
        <circle cx="145" cy="132" r="9" fill="#2F2B36" />
        <circle cx="215" cy="130" r="8" fill="#2F2B36" />
        <circle cx="185" cy="76" r="8" fill="#2F2B36" />
        <circle cx="164" cy="115" r="12" fill="none" stroke="#9B4D8C" strokeWidth="4" />
      </svg>
    );
  }

  if (type === "bruschetta") {
    return (
      <svg
        viewBox="0 0 360 220"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={alt}
        className="card-svg"
      >
        <rect width="360" height="220" fill="#3B312B" />
        <rect x="45" y="45" width="270" height="130" rx="18" fill="#5D4838" />
        <g transform="translate(65, 70)">
          <rect width="98" height="72" rx="22" fill="#E3B16F" />
          <circle cx="34" cy="30" r="12" fill="#D94B38" />
          <circle cx="62" cy="40" r="13" fill="#D94B38" />
          <ellipse cx="48" cy="24" rx="12" ry="6" fill="#4C8C4A" />
        </g>
        <g transform="translate(192, 70)">
          <rect width="98" height="72" rx="22" fill="#E3B16F" />
          <circle cx="38" cy="40" r="13" fill="#D94B38" />
          <circle cx="65" cy="28" r="12" fill="#D94B38" />
          <ellipse cx="52" cy="45" rx="12" ry="6" fill="#4C8C4A" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 220"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={alt}
      className="card-svg"
    >
      <rect width="360" height="220" fill="#F7EEDB" />
      <ellipse cx="180" cy="158" rx="108" ry="26" fill="#FFFFFF" />
      {/* Layered lemon cake */}
      <polygon points="115,152 245,152 232,76 128,76" fill="#F4CE14" />
      <rect x="124" y="100" width="112" height="12" fill="#FFFDF5" />
      <rect x="120" y="128" width="120" height="12" fill="#FFFDF5" />
      <path d="M128,76 Q180,62 232,76 Z" fill="#FFFDF5" />
      <circle cx="180" cy="65" r="14" fill="#F4CE14" />
      <ellipse cx="195" cy="60" rx="10" ry="5" fill="#495E57" />
    </svg>
  );
}
