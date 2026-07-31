import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
}

export const Logo: React.FC<LogoProps> = ({ className = 'h-12 w-auto', size }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      style={size ? { height: size, width: 'auto' } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo Pet Shop Cani & Gatti"
    >
      {/* Background Rounded Card - Cyan / Teal */}
      <rect x="5" y="5" width="190" height="190" rx="42" fill="#01BBAD" />

      {/* Top Header Text: PET SHOP */}
      <text
        x="100"
        y="42"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="17"
        fontWeight="800"
        letterSpacing="2.5"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        PET SHOP
      </text>

      {/* Brand Title: Cani & Gatti */}
      <text
        x="100"
        y="78"
        textAnchor="middle"
        fill="#553E8E"
        fontSize="24"
        fontWeight="900"
        letterSpacing="-0.5"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Cani &amp; Gatti
      </text>

      {/* Ground Hill Curve */}
      <path
        d="M 35 168 Q 100 160 165 168"
        stroke="#553E8E"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* --- DOG (LEFT) --- */}
      <g id="dog-illustration">
        {/* Left Ear */}
        <path d="M 58 110 C 48 100 42 120 50 132 C 55 140 64 135 62 122 Z" fill="#553E8E" />
        {/* Right Ear */}
        <path d="M 94 110 C 100 100 104 120 98 130 C 92 138 88 130 90 120 Z" fill="#FFFFFF" />

        {/* Dog Head */}
        <circle cx="75" cy="118" r="22" fill="#FFFFFF" />

        {/* Eye Patch (Left Eye) */}
        <ellipse cx="68" cy="115" rx="7" ry="8" fill="#553E8E" />
        {/* Left Eye */}
        <circle cx="68" cy="115" r="2.5" fill="#FFFFFF" />
        {/* Right Eye */}
        <circle cx="83" cy="115" r="2.5" fill="#553E8E" />

        {/* Muzzle */}
        <ellipse cx="75" cy="124" rx="8" ry="6" fill="#F4EFFA" />
        {/* Nose */}
        <ellipse cx="75" cy="121" rx="3.5" ry="2.5" fill="#3F2D6F" />
        {/* Mouth */}
        <path d="M 72 125 Q 75 128 78 125" stroke="#3F2D6F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* Tongue */}
        <path d="M 74 127 Q 75 131 76 127" fill="#F39AD8" />

        {/* Dog Collar */}
        <rect x="67" y="137" width="16" height="3" rx="1.5" fill="#F39AD8" />

        {/* Dog Body */}
        <path d="M 60 139 C 60 165 90 165 90 139 Z" fill="#FFFFFF" />
        {/* Dog Paws */}
        <ellipse cx="68" cy="164" rx="5" ry="3" fill="#FFFFFF" stroke="#E2D8F2" strokeWidth="1" />
        <ellipse cx="82" cy="164" rx="5" ry="3" fill="#FFFFFF" stroke="#E2D8F2" strokeWidth="1" />
      </g>

      {/* --- CAT (RIGHT) --- */}
      <g id="cat-illustration">
        {/* Cat Tail */}
        <path
          d="M 148 160 C 165 155 165 125 152 126 C 145 127 148 136 153 135"
          stroke="#7952B3"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Left Ear */}
        <polygon points="112,112 118,98 126,110" fill="#7952B3" />
        <polygon points="115,111 119,102 124,110" fill="#F39AD8" />

        {/* Right Ear */}
        <polygon points="134,110 142,98 148,112" fill="#7952B3" />
        <polygon points="136,110 141,102 145,110" fill="#F39AD8" />

        {/* Cat Head */}
        <circle cx="130" cy="118" r="18" fill="#7952B3" />

        {/* Cat Eyes (Happy Arcs) */}
        <path d="M 121 116 Q 124 113 127 116" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 133 116 Q 136 113 139 116" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Cat Muzzle / Nose */}
        <polygon points="129,120 131,120 130,122" fill="#F39AD8" />
        {/* Whiskers Left */}
        <line x1="114" y1="119" x2="122" y2="121" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="114" y1="123" x2="122" y2="123" stroke="#FFFFFF" strokeWidth="1" />
        {/* Whiskers Right */}
        <line x1="138" y1="121" x2="146" y2="119" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="138" y1="123" x2="146" y2="123" stroke="#FFFFFF" strokeWidth="1" />

        {/* Cat Body */}
        <path d="M 116 133 C 116 165 144 165 144 133 Z" fill="#7952B3" />
        {/* Cat Paws */}
        <ellipse cx="123" cy="164" rx="4.5" ry="3" fill="#7952B3" stroke="#553E8E" strokeWidth="1" />
        <ellipse cx="137" cy="164" rx="4.5" ry="3" fill="#7952B3" stroke="#553E8E" strokeWidth="1" />
      </g>
    </svg>
  );
};
