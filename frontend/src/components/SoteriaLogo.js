import React from 'react';

export function SoteriaLogo({ variant = 'light', size = 40, onClick }) {
  const outerStroke = variant === 'dark' ? '#E0182D' : '#9B0D25';
  const innerStroke = variant === 'dark' ? '#FF4D63' : '#C41230';
  const hollowFill = variant === 'dark' ? '#0D0D0F' : '#FFFFFF';

  const content = (
    <>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer steadfast deep-red S-path with opposing arrows */}
        <path
          d="M72 18 H34 V48 H66 V82 H28"
          stroke={outerStroke}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Top-right arrow head */}
        <path
          d="M68 8 L86 18 L68 28 Z"
          fill={hollowFill}
          stroke={outerStroke}
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        {/* Bottom-left arrow head */}
        <path
          d="M32 72 L14 82 L32 92 Z"
          fill={hollowFill}
          stroke={outerStroke}
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        {/* Hollow inner double-line track */}
        <path
          d="M71 18 H34 V48 H66 V82 H29"
          stroke={hollowFill}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lively inner accent guide line */}
        <path
          d="M71 18 H34 V48 H66 V82 H29"
          stroke={innerStroke}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="6 4"
        />
      </svg>
      <span className="brand-text-wrap">
        <span className="brand-wordmark">SOTERIA</span>
        <span className="brand-motto">Lighting the Way Out</span>
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className={`brand-lockup ${variant}`}
        onClick={onClick}
        aria-label="Soteria Home"
      >
        {content}
      </button>
    );
  }

  return <div className={`brand-lockup ${variant}`}>{content}</div>;
}
