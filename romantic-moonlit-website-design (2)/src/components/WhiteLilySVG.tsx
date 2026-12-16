import React from 'react';

interface WhiteLilySVGProps {
  className?: string;
  size?: number;
  glowing?: boolean;
}

export const WhiteLilySVG: React.FC<WhiteLilySVGProps> = ({
  className = '',
  size = 120,
  glowing = false,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${glowing ? 'drop-shadow-[0_0_18px_rgba(253,251,247,0.5)]' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lilyCenterGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F3D8D8" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#FDFBF7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ECE5D8" stopOpacity="0.7" />
        </radialGradient>
        <linearGradient id="petalLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="55%" stopColor="#F8F4EC" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#E9C5C8" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="petalDeep" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FDFBF7" stopOpacity="0.88" />
          <stop offset="70%" stopColor="#EAE2D3" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#DCA4AA" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="stamenGold" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#D9C08C" />
          <stop offset="100%" stopColor="#A98643" />
        </linearGradient>
      </defs>

      {/* Outer back 3 petals */}
      <g opacity="0.88">
        {/* Top back petal */}
        <path
          d="M100 98 C82 65, 76 28, 100 10 C124 28, 118 65, 100 98 Z"
          fill="url(#petalDeep)"
          stroke="rgba(217,192,140,0.28)"
          strokeWidth="0.8"
        />
        {/* Bottom Left back petal */}
        <path
          d="M100 100 C74 115, 42 135, 22 128 C34 100, 66 86, 100 100 Z"
          fill="url(#petalDeep)"
          stroke="rgba(217,192,140,0.28)"
          strokeWidth="0.8"
          transform="rotate(-18 100 100)"
        />
        {/* Bottom Right back petal */}
        <path
          d="M100 100 C126 115, 158 135, 178 128 C166 100, 134 86, 100 100 Z"
          fill="url(#petalDeep)"
          stroke="rgba(217,192,140,0.28)"
          strokeWidth="0.8"
          transform="rotate(18 100 100)"
        />
      </g>

      {/* Inner front 3 petals */}
      <g>
        {/* Upper Right petal */}
        <path
          d="M100 100 C108 66, 134 38, 162 42 C158 72, 132 94, 100 100 Z"
          fill="url(#petalLight)"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1"
        />
        {/* Upper Left petal */}
        <path
          d="M100 100 C92 66, 66 38, 38 42 C42 72, 68 94, 100 100 Z"
          fill="url(#petalLight)"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1"
        />
        {/* Bottom Center petal */}
        <path
          d="M100 100 C118 128, 126 164, 100 186 C74 164, 82 128, 100 100 Z"
          fill="url(#petalLight)"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1"
        />
      </g>

      {/* Delicate midrib veins */}
      <g stroke="rgba(217,192,140,0.32)" strokeWidth="0.9" strokeLinecap="round">
        <path d="M100 96 Q100 58 100 26" />
        <path d="M100 98 Q128 70 150 52" />
        <path d="M100 98 Q72 70 50 52" />
        <path d="M100 104 Q100 140 100 170" />
      </g>

      {/* Soft glowing heart center */}
      <circle cx="100" cy="100" r="14" fill="url(#lilyCenterGlow)" opacity="0.9" />
      <circle cx="100" cy="100" r="5" fill="#E5D2AA" opacity="0.95" />

      {/* Champagne gold stamens */}
      <g stroke="url(#stamenGold)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M100 100 Q92 84 86 76" />
        <path d="M100 100 Q108 82 115 74" />
        <path d="M100 100 Q84 94 75 94" />
        <path d="M100 100 Q118 96 126 92" />
        <path d="M100 100 Q98 116 94 126" />
        <path d="M100 100 Q108 114 114 122" />
      </g>
      <g fill="#C6A462">
        <ellipse cx="86" cy="75" rx="3" ry="1.6" transform="rotate(-35 86 75)" />
        <ellipse cx="115" cy="73" rx="3" ry="1.6" transform="rotate(35 115 73)" />
        <ellipse cx="74" cy="94" rx="3" ry="1.6" transform="rotate(-10 74 94)" />
        <ellipse cx="127" cy="92" rx="3" ry="1.6" transform="rotate(15 127 92)" />
        <ellipse cx="94" cy="127" rx="3" ry="1.6" transform="rotate(70 94 127)" />
        <ellipse cx="115" cy="123" rx="3" ry="1.6" transform="rotate(-40 115 123)" />
      </g>
    </svg>
  );
};
