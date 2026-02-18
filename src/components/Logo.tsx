export function Logo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8d5e0" />
          <stop offset="50%" stopColor="#d4c4d8" />
          <stop offset="100%" stopColor="#c2b0c6" />
        </linearGradient>
        <linearGradient id="nail-grad" x1="16" y1="8" x2="24" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f7e9f2" />
          <stop offset="100%" stopColor="#e6dde8" />
        </linearGradient>
      </defs>
      {/* Background circle */}
      <circle cx="20" cy="20" r="19" fill="url(#logo-grad)" opacity="0.3" />
      <circle cx="20" cy="20" r="19" stroke="url(#logo-grad)" strokeWidth="1" fill="none" />
      {/* Stylized nail / petal shape */}
      <path
        d="M20 6C16.5 6 14 9 14 13v8c0 5 2.5 9.5 6 11.5 3.5-2 6-6.5 6-11.5v-8c0-4-2.5-7-6-7z"
        fill="url(#nail-grad)"
        stroke="#b8a0b8"
        strokeWidth="0.8"
      />
      {/* Shine accent */}
      <path
        d="M17 12c0-2.5 1.2-4.2 3-4.8"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Small sparkle dots */}
      <circle cx="10" cy="12" r="1" fill="#d4c4d8" opacity="0.6" />
      <circle cx="31" cy="15" r="0.8" fill="#d4c4d8" opacity="0.5" />
      <circle cx="28" cy="28" r="0.6" fill="#d4c4d8" opacity="0.4" />
    </svg>
  );
}
