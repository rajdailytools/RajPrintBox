export function HeroIllustration() {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 560 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration of a studio printer, calibrated paper sheets, registration crop marks, rulers, and CMYK colour swatches"
        className="w-full h-auto block"
      >
        <defs>
          <linearGradient id="rp-card-bg" x1="0" y1="0" x2="560" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6F5F8" />
            <stop offset="100%" stopColor="#F6FAFB" />
          </linearGradient>
          <linearGradient id="rp-printer-body" x1="120" y1="150" x2="430" y2="275" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#087E9B" />
            <stop offset="100%" stopColor="#065E75" />
          </linearGradient>
          <linearGradient id="rp-printer-top" x1="130" y1="145" x2="420" y2="195" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16B8C4" />
            <stop offset="100%" stopColor="#0E95A6" />
          </linearGradient>
          <filter id="rp-soft-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#087E9B" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Backdrop technical drafting canvas */}
        <rect
          x="12"
          y="12"
          width="536"
          height="416"
          rx="28"
          className="fill-[#F3F9FB] dark:fill-[#141A23] stroke-[#D7E9EE] dark:stroke-[#1F2A38]"
          strokeWidth="1.5"
        />

        {/* Subtle technical grid */}
        <g className="stroke-[#087E9B]/10 dark:stroke-[#16B8C4]/10" strokeWidth="1">
          <line x1="80" y1="24" x2="80" y2="416" />
          <line x1="160" y1="24" x2="160" y2="416" />
          <line x1="240" y1="24" x2="240" y2="416" />
          <line x1="320" y1="24" x2="320" y2="416" />
          <line x1="400" y1="24" x2="400" y2="416" />
          <line x1="480" y1="24" x2="480" y2="416" />
          <line x1="24" y1="90" x2="536" y2="90" />
          <line x1="24" y1="170" x2="536" y2="170" />
          <line x1="24" y1="250" x2="536" y2="250" />
          <line x1="24" y1="330" x2="536" y2="330" />
        </g>

        {/* Top Horizontal Ruler / Measurement Guide */}
        <g transform="translate(118, 34)">
          <rect
            x="0"
            y="0"
            width="324"
            height="24"
            rx="6"
            className="fill-white dark:fill-[#1B2430] stroke-[#CBE3E9] dark:stroke-[#2A3748]"
            strokeWidth="1.2"
          />
          {[16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240, 256, 272, 288, 304].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={idx % 2 === 0 ? 11 : 15}
              x2={x}
              y2="23"
              className="stroke-[#087E9B]/60 dark:stroke-[#16B8C4]/70"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          ))}
          <text
            x="162"
            y="10"
            textAnchor="middle"
            className="fill-[#68717C] dark:fill-[#9BA5B4]"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            210 mm · A4 TRIM + 3 mm BLEED
          </text>
        </g>

        {/* Left Colour Swatch Fan */}
        <g transform="translate(36, 128)" filter="url(#rp-soft-shadow)">
          <rect x="0" y="0" width="52" height="162" rx="12" className="fill-white dark:fill-[#1B2430] stroke-[#D7E9EE] dark:stroke-[#2A3748]" strokeWidth="1.2" />
          <rect x="9" y="10" width="34" height="28" rx="6" fill="#087E9B" />
          <rect x="9" y="45" width="34" height="28" rx="6" fill="#16B8C4" />
          <rect x="9" y="80" width="34" height="28" rx="6" fill="#F4C542" />
          <rect x="9" y="115" width="34" height="28" rx="6" fill="#F05A7E" />
          <text x="26" y="155" textAnchor="middle" className="fill-[#68717C] dark:fill-[#9BA5B4]" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            CMYK
          </text>
        </g>

        {/* Right Vertical Measurement Bar */}
        <g transform="translate(476, 118)">
          <line x1="16" y1="8" x2="16" y2="212" stroke="#16B8C4" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="8" y1="8" x2="24" y2="8" stroke="#087E9B" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="212" x2="24" y2="212" stroke="#087E9B" strokeWidth="2" strokeLinecap="round" />
          <rect x="-4" y="92" width="44" height="28" rx="6" className="fill-white dark:fill-[#1B2430] stroke-[#CBE3E9] dark:stroke-[#2A3748]" strokeWidth="1.2" />
          <text x="18" y="109" textAnchor="middle" className="fill-[#087E9B] dark:fill-[#16B8C4]" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            297mm
          </text>
        </g>

        {/* Background feed paper sheets */}
        <g filter="url(#rp-soft-shadow)">
          {/* Rear offset sheet */}
          <rect
            x="196"
            y="72"
            width="184"
            height="100"
            rx="10"
            className="fill-[#EBF6F9] dark:fill-[#222E3D] stroke-[#CBE3E9] dark:stroke-[#324256]"
            strokeWidth="1.4"
          />
          {/* Front feed sheet */}
          <path
            d="M182 86C182 80.4772 186.477 76 192 76H342L368 102V162H182V86Z"
            className="fill-white dark:fill-[#1E2733] stroke-[#C7E0E7] dark:stroke-[#334457]"
            strokeWidth="1.5"
          />
          <path d="M342 76V102H368L342 76Z" fill="#F4C542" />
          <rect x="204" y="102" width="74" height="6" rx="3" className="fill-[#087E9B]/20 dark:fill-[#16B8C4]/25" />
          <rect x="204" y="116" width="114" height="5" rx="2.5" className="fill-[#087E9B]/12 dark:fill-[#16B8C4]/15" />
          <rect x="204" y="128" width="92" height="5" rx="2.5" className="fill-[#087E9B]/12 dark:fill-[#16B8C4]/15" />
        </g>

        {/* Main Studio Printer Unit */}
        <g filter="url(#rp-soft-shadow)">
          {/* Printer chassis */}
          <rect x="116" y="152" width="328" height="122" rx="22" fill="url(#rp-printer-body)" />
          {/* Top bezel highlight */}
          <rect x="116" y="152" width="328" height="44" rx="20" fill="url(#rp-printer-top)" />
          {/* Paper feed recess */}
          <rect x="166" y="158" width="228" height="10" rx="5" fill="#054C5E" />
          {/* Control panel indicators */}
          <rect x="144" y="212" width="54" height="14" rx="7" fill="#054C5E" />
          <circle cx="372" cy="219" r="6" fill="#F4C542" />
          <circle cx="394" cy="219" r="5" fill="#16B8C4" />
          <circle cx="413" cy="219" r="5" fill="#F05A7E" />
          {/* Output tray slot */}
          <rect x="156" y="246" width="248" height="16" rx="8" fill="#043D4C" />
        </g>

        {/* Emerging Calibrated Print Proof Sheet */}
        <g filter="url(#rp-soft-shadow)">
          <rect
            x="172"
            y="252"
            width="216"
            height="156"
            rx="12"
            className="fill-white dark:fill-[#18212C] stroke-[#CBE3E9] dark:stroke-[#2D3D50]"
            strokeWidth="1.5"
          />

          {/* Pink dashed bleed guide inside proof sheet */}
          <rect
            x="184"
            y="264"
            width="192"
            height="132"
            rx="4"
            fill="none"
            stroke="#F05A7E"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />

          {/* Cyan trim safe guide */}
          <rect
            x="194"
            y="274"
            width="172"
            height="112"
            rx="3"
            className="fill-[#F6FAFB] dark:fill-[#121821] stroke-[#16B8C4]/60"
            strokeWidth="1"
          />

          {/* Corner Registration Crop Marks */}
          <g stroke="#17191F" className="dark:stroke-slate-300" strokeWidth="1.4" strokeLinecap="round">
            {/* Top-left */}
            <line x1="184" y1="258" x2="184" y2="263" />
            <line x1="178" y1="264" x2="183" y2="264" />
            {/* Top-right */}
            <line x1="376" y1="258" x2="376" y2="263" />
            <line x1="377" y1="264" x2="382" y2="264" />
            {/* Bottom-left */}
            <line x1="184" y1="397" x2="184" y2="402" />
            <line x1="178" y1="396" x2="183" y2="396" />
            {/* Bottom-right */}
            <line x1="376" y1="397" x2="376" y2="402" />
            <line x1="377" y1="396" x2="382" y2="396" />
          </g>

          {/* Printed layout blocks on the proof */}
          <rect x="206" y="286" width="66" height="44" rx="6" fill="#087E9B" fillOpacity="0.14" />
          <circle cx="239" cy="308" r="13" fill="#16B8C4" />
          <circle cx="249" cy="308" r="9" fill="#F4C542" fillOpacity="0.9" />

          <rect x="282" y="288" width="70" height="7" rx="3.5" fill="#087E9B" />
          <rect x="282" y="302" width="56" height="5" rx="2.5" className="fill-slate-300 dark:fill-slate-600" />
          <rect x="282" y="313" width="64" height="5" rx="2.5" className="fill-slate-300 dark:fill-slate-600" />
          <rect x="282" y="324" width="44" height="5" rx="2.5" className="fill-slate-200 dark:fill-slate-700" />

          {/* Calibration colour strip at bottom of proof */}
          <rect x="206" y="346" width="24" height="10" rx="2.5" fill="#087E9B" />
          <rect x="234" y="346" width="24" height="10" rx="2.5" fill="#16B8C4" />
          <rect x="262" y="346" width="24" height="10" rx="2.5" fill="#F4C542" />
          <rect x="290" y="346" width="24" height="10" rx="2.5" fill="#F05A7E" />
          <rect x="318" y="346" width="34" height="10" rx="2.5" className="fill-[#17191F] dark:fill-slate-300" />

          {/* Proof spec readout */}
          <text
            x="206"
            y="374"
            className="fill-[#68717C] dark:fill-[#9BA5B4]"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            300 DPI · 170 GSM · 2480×3508 px
          </text>
        </g>
      </svg>
    </div>
  );
}
