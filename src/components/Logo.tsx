interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-[34px] sm:h-[34px] shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#087E9B" />
        {/* Top paper sheet entering printer */}
        <path d="M20 12C20 10.8954 20.8954 10 22 10H38L44 16V24H20V12Z" fill="#FFFFFF" />
        <path d="M38 10V16H44L38 10Z" fill="#F4C542" />
        {/* Printer housing */}
        <rect x="12" y="23" width="40" height="22" rx="6" fill="#16B8C4" />
        <rect x="12" y="23" width="40" height="9" rx="4.5" fill="#4BE0EC" fillOpacity="0.28" />
        {/* Yellow accent indicator */}
        <circle cx="44" cy="30" r="2.6" fill="#F4C542" />
        {/* Paper exit slot */}
        <rect x="18" y="38" width="28" height="4" rx="2" fill="#054F63" />
        {/* Printed sheet emerging */}
        <path d="M20 39H44V52C44 53.1046 43.1046 54 42 54H22C20.8954 54 20 53.1046 20 52V39Z" fill="#FFFFFF" />
        {/* Crisp print strokes */}
        <rect x="25" y="44" width="14" height="2.4" rx="1.2" fill="#087E9B" />
        <rect x="25" y="48.5" width="9" height="2.4" rx="1.2" fill="#16B8C4" />
      </svg>
      {!compact && (
        <span className="text-[19px] sm:text-xl font-bold tracking-tight text-[#17191F] dark:text-white leading-none">
          Raj<span className="text-[#087E9B] dark:text-[#16B8C4]">Print</span>Box
        </span>
      )}
    </span>
  );
}
