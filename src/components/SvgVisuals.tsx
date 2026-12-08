import React from 'react';

export const TechnicianPortrait: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Technician portrait avatar"
  >
    <rect width="64" height="64" rx="14" fill="#EEF4FF" />
    <circle cx="32" cy="25" r="11" fill="#F2C6A0" />
    {/* Safety helmet */}
    <path
      d="M19 23C19 15.8203 24.8203 10 32 10C39.1797 10 45 15.8203 45 23H19Z"
      fill="#165CE6"
    />
    <rect x="17" y="21.5" width="30" height="3.5" rx="1.75" fill="#0F3FA8" />
    <rect x="29.5" y="13" width="5" height="6" rx="1.5" fill="#93C5FD" />
    {/* Eyes & smile */}
    <circle cx="28" cy="28" r="1.4" fill="#1E293B" />
    <circle cx="36" cy="28" r="1.4" fill="#1E293B" />
    <path d="M28.5 32C29.8 33.4 34.2 33.4 35.5 32" stroke="#9A5B3C" strokeWidth="1.6" strokeLinecap="round" />
    {/* High-vis campus tech jacket */}
    <path
      d="M14 56C14 45.5066 22.0589 39 32 39C41.9411 39 50 45.5066 50 56V64H14V56Z"
      fill="#1E3A8A"
    />
    <path d="M24 41L29 52H35L40 41" fill="#F8FAFC" />
    <rect x="20" y="47" width="5" height="10" rx="1" fill="#FBBF24" />
    <rect x="39" y="47" width="5" height="10" rx="1" fill="#FBBF24" />
  </svg>
);

interface MapProps {
  variant?: 'handover' | 'dispatch';
}

export const PhnomPenhIncidentMap: React.FC<MapProps> = ({ variant = 'handover' }) => {
  const isDispatch = variant === 'dispatch';

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#EEF3FA]">
      <svg
        viewBox="0 0 460 190"
        className="w-full h-44 sm:h-48 block"
        role="img"
        aria-label="Toul Kork District Street 289 optical fault map"
      >
        {/* Background campus blocks */}
        <rect width="460" height="190" fill="#EDF2F9" />
        <rect x="18" y="16" width="110" height="58" rx="6" fill="#E2E9F5" />
        <rect x="150" y="16" width="142" height="58" rx="6" fill="#E2E9F5" />
        <rect x="316" y="16" width="126" height="58" rx="6" fill="#DCE6F5" />
        <rect x="18" y="110" width="122" height="62" rx="6" fill="#E2E9F5" />
        <rect x="164" y="110" width="132" height="62" rx="6" fill="#E2E9F5" />
        <rect x="320" y="110" width="122" height="62" rx="6" fill="#E2E9F5" />

        {/* Roads */}
        <line x1="0" y1="92" x2="460" y2="92" stroke="#FFFFFF" strokeWidth="14" />
        <line x1="0" y1="92" x2="460" y2="92" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="140" y1="0" x2="140" y2="190" stroke="#FFFFFF" strokeWidth="11" />
        <line x1="305" y1="0" x2="305" y2="190" stroke="#FFFFFF" strokeWidth="11" />

        {/* Road labels */}
        <text x="165" y="88" fontSize="9.5" fontWeight="600" fill="#475569" fontFamily="DM Sans, sans-serif">
          STREET 289 · TOUL KORK DISTRICT
        </text>
        <text x="26" y="48" fontSize="9" fontWeight="600" fill="#64748B" fontFamily="DM Sans, sans-serif">
          BLDG B (UNIT 204)
        </text>
        <text x="332" y="48" fontSize="9" fontWeight="600" fill="#64748B" fontFamily="DM Sans, sans-serif">
          {isDispatch ? 'B3 TECH SHOP' : 'OLT-TK01 NODE'}
        </text>

        {/* Fiber route line */}
        <path
          d={isDispatch ? 'M375 56 L375 92 L222 92 L72 92 L72 58' : 'M72 58 L72 92 L222 92'}
          stroke={isDispatch ? '#165CE6' : '#DC2626'}
          strokeWidth="3"
          strokeDasharray={isDispatch ? '6 4' : '5 3'}
          fill="none"
        />

        {/* Dorm B marker */}
        <circle cx="72" cy="58" r="7" fill="#165CE6" stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Junction Box / Fault point JB-289-A */}
        <circle cx="222" cy="92" r="14" fill="#FEE2E2" opacity="0.85" />
        <circle cx="222" cy="92" r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="172" y="114" width="114" height="22" rx="5" fill="#1E293B" />
        <text x="229" y="128" fontSize="9" fontWeight="600" fill="#FFFFFF" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
          Box JB-289-A (418m)
        </text>

        {/* Tech Unit 04 marker when dispatch */}
        {isDispatch && (
          <g>
            <circle cx="375" cy="56" r="8" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="315" y="68" width="122" height="18" rx="4" fill="#0F172A" />
            <text x="376" y="80" fontSize="8.5" fontWeight="600" fill="#FFFFFF" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
              Unit 04 · 1.4km away
            </text>
          </g>
        )}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white/95 px-3.5 py-2 text-xs text-slate-600">
        <span className="font-medium text-slate-800">
          {isDispatch
            ? 'Est. Travel: 4 mins (Unit 04)'
            : 'Street 289 Optical Distribution Point'}
        </span>
        <span className="font-mono text-[11px] text-slate-500">
          11.5761° N, 104.8965° E
        </span>
      </div>
    </div>
  );
};
