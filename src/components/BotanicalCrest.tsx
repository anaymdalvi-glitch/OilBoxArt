import { useState } from 'react';
import { HOTLINKED_LOGO_URL } from '../types/packaging';

interface BotanicalCrestProps {
  alt: string;
  className?: string;
}

export function BotanicalCrest({ alt, className = '' }: BotanicalCrestProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-[#F7EFDC] select-none ${className}`}
        aria-label={alt}
      >
        <svg
          viewBox="0 0 140 110"
          className="w-full h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="70"
            cy="46"
            r="34"
            stroke="#D4AA5B"
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />
          <path
            d="M70 18C62 28 58 40 70 58C82 40 78 28 70 18Z"
            stroke="#F7EFDC"
            strokeWidth="1.4"
          />
          <path
            d="M70 58C56 54 46 44 46 32C58 34 66 44 70 58Z"
            stroke="#D4AA5B"
            strokeWidth="1.2"
          />
          <path
            d="M70 58C84 54 94 44 94 32C82 34 74 44 70 58Z"
            stroke="#D4AA5B"
            strokeWidth="1.2"
          />
          <text
            x="70"
            y="100"
            textAnchor="middle"
            fill="#F7EFDC"
            fontSize="12"
            fontFamily="Cormorant Garamond, Georgia, serif"
            letterSpacing="2.4"
          >
            DAHIMBE FARM
          </text>
        </svg>
      </div>
    );
  }

  return (
    <img
      src={HOTLINKED_LOGO_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`w-full h-auto block ${className}`}
    />
  );
}
