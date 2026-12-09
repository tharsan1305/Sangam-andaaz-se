export function KolamDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E8A317]/60 to-[#6B1E2E]/35" />
      <svg
        width="76"
        height="22"
        viewBox="0 0 76 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#6B1E2E]/80"
      >
        {/* Pulli (kolam dots) */}
        <circle cx="14" cy="11" r="1.8" fill="#E8A317" />
        <circle cx="38" cy="11" r="2.2" fill="#6B1E2E" />
        <circle cx="62" cy="11" r="1.8" fill="#E8A317" />
        <circle cx="26" cy="5.5" r="1.4" fill="#6B1E2E" opacity="0.65" />
        <circle cx="26" cy="16.5" r="1.4" fill="#6B1E2E" opacity="0.65" />
        <circle cx="50" cy="5.5" r="1.4" fill="#6B1E2E" opacity="0.65" />
        <circle cx="50" cy="16.5" r="1.4" fill="#6B1E2E" opacity="0.65" />
        {/* Sikku kolam loops */}
        <path
          d="M6 11C10 4 18 4 26 11C34 18 42 18 50 11C58 4 66 4 70 11C66 18 58 18 50 11C42 4 34 4 26 11C18 18 10 18 6 11Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E8A317]/60 to-[#6B1E2E]/35" />
    </div>
  );
}
