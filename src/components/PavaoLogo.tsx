import React from 'react';

interface PavaoLogoProps {
  className?: string;
  label?: string;
}

export const PavaoLogo: React.FC<PavaoLogoProps> = ({
  className = 'w-14 h-14',
  label = 'Pavao Cleaning Solutions Emblem',
}) => {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`aspect-square shrink-0 select-none ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Outer Mint Emblem Disc with crisp double border */}
      <circle cx="80" cy="80" r="76" fill="#C9F0E1" stroke="#174B3B" strokeWidth="4" />
      <circle cx="80" cy="80" r="68" stroke="#174B3B" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle
        cx="80"
        cy="80"
        r="62"
        stroke="#28775D"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* Leaf-Inspired Botanical Crest */}
      <path
        d="M80 24C80 24 63 39.5 63 54.5C63 63.8888 70.6112 71.5 80 71.5C89.3888 71.5 97 63.8888 97 54.5C97 39.5 80 24 80 24Z"
        fill="#174B3B"
      />
      <path
        d="M80 31.5V67.5M80 47.5L89 39.5M80 55.5L71 47.5"
        stroke="#C9F0E1"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Subtle Four-Point Sparkle Elements */}
      <path
        d="M42 42L44.8 48.2L51 51L44.8 53.8L42 60L39.2 53.8L33 51L39.2 48.2L42 42Z"
        fill="#174B3B"
      />
      <path
        d="M118 42L120 46.5L124.5 48.5L120 50.5L118 55L116 50.5L111.5 48.5L116 46.5L118 42Z"
        fill="#C5A96E"
      />
      <path
        d="M113 64L114.2 66.8L117 68L114.2 69.2L113 72L111.8 69.2L109 68L111.8 66.8L113 64Z"
        fill="#28775D"
      />

      {/* Dark Forest Green PAVAO Wordmark inside Emblem */}
      <text
        x="80"
        y="102"
        textAnchor="middle"
        fill="#174B3B"
        fontFamily="'Bricolage Grotesque', sans-serif"
        fontWeight="800"
        fontSize="30"
        letterSpacing="2.4"
      >
        PAVAO
      </text>

      {/* Hairline Divider & Cleaning Solutions Sub-inscription */}
      <line x1="40" y1="109" x2="120" y2="109" stroke="#C5A96E" strokeWidth="1.5" />
      <text
        x="80"
        y="122"
        textAnchor="middle"
        fill="#174B3B"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="8.2"
        letterSpacing="2"
      >
        CLEANING SOLUTIONS
      </text>
    </svg>
  );
};
