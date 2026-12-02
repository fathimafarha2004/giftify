import React from 'react';

export default function Logo({ compact = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="12" fill="url(#giftifyGrad)" />
        <rect x="9" y="17" width="22" height="15" rx="3" fill="#FFFBF7" />
        <rect x="7.5" y="13" width="25" height="5" rx="2.5" fill="#FFE6EC" />
        <rect x="18.2" y="13" width="3.6" height="19" fill="#D94E6F" />
        <path
          d="M20 13C17.2 13 13.8 11.4 14.2 8.7C14.6 6.4 18.2 7.2 20 11.2C21.8 7.2 25.4 6.4 25.8 8.7C26.2 11.4 22.8 13 20 13Z"
          fill="#FFFBF7"
          stroke="#D94E6F"
          strokeWidth="1.4"
        />
        <defs>
          <linearGradient id="giftifyGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F58CA4" />
            <stop offset="1" stopColor="#D94E6F" />
          </linearGradient>
        </defs>
      </svg>
      {!compact && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.65rem',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--text-dark)',
            }}
          >
            Giftify
          </span>
          <span
            style={{
              fontSize: '0.62rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--rose-primary)',
              fontWeight: 700,
              marginTop: '2px',
            }}
          >
            Curated Sri Lanka
          </span>
        </span>
      )}
    </span>
  );
}

