export function Logo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Isometric Crate / Package Frame */}
      <path
        d="M16 3L28 9.75V22.25L16 29L4 22.25V9.75L16 3Z"
        stroke="#e07a2b"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Top & Center Structural Seams */}
      <path
        d="M4 9.75L16 16.5L28 9.75"
        stroke="#f59e0b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 16.5V29"
        stroke="#e07a2b"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Inner Verified Core */}
      <rect
        x="13.5"
        y="7.5"
        width="5"
        height="5"
        rx="1"
        transform="rotate(45 16 10)"
        fill="#f59e0b"
      />
    </svg>
  );
}
