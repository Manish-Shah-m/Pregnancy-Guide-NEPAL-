import { cn } from "@/lib/utils";

export function ProgressRing({ value, size = 160, stroke = 10, label, sub, track = "rgba(22,34,74,.12)", color = "#ea7458", textColor = "#16224a" }: {
  value: number; size?: number; stroke?: number; label: string; sub?: string; track?: string; color?: string; textColor?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }} role="img" aria-label={`${label}. ${Math.round(value * 100)} percent of pregnancy complete`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, Math.max(0, value)))} style={{ transition: "stroke-dashoffset 1s ease" }} />
      </svg>
      <div className="absolute text-center" style={{ color: textColor }}>
        <div className="font-display num text-3xl font-semibold leading-none">{label}</div>
        {sub && <div className="mt-1 text-xs font-semibold uppercase tracking-wider opacity-70">{sub}</div>}
      </div>
    </div>
  );
}

/** Abstract Nepal route map used as an illustration for the finder promo. */
export function MapArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 320" className={cn("w-full", className)} role="img" aria-label="Illustration of a map with a route between your location and a maternity facility">
      <defs><pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#ffffff" strokeOpacity=".07" /></pattern></defs>
      <rect width="480" height="320" rx="20" fill="#16224a" />
      <rect width="480" height="320" rx="20" fill="url(#g)" />
      <path d="M-10 230C70 200 90 150 170 160s120 70 200 20 90-90 130-80" fill="none" stroke="#2a3866" strokeWidth="22" strokeLinecap="round" />
      <path d="M-10 90C60 110 120 60 200 70s100 60 160 40" fill="none" stroke="#2a3866" strokeWidth="12" strokeLinecap="round" />
      <path d="M60 238C110 190 130 160 200 168s130 60 190 10" fill="none" stroke="#ea7458" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
      <circle cx="60" cy="238" r="9" fill="#b7aadb" /><circle cx="60" cy="238" r="20" fill="#b7aadb" fillOpacity=".25" />
      <g transform="translate(390 178)"><path d="M0 0c-14-18-24-28-24-42a24 24 0 1 1 48 0c0 14-10 24-24 42Z" fill="#ea7458" /><rect x="-3" y="-56" width="6" height="22" rx="1" fill="#fcfaf6" /><rect x="-11" y="-48" width="22" height="6" rx="1" fill="#fcfaf6" /></g>
      <g fill="#f4e2b0"><circle cx="250" cy="72" r="5" /><circle cx="140" cy="262" r="5" /><circle cx="320" cy="250" r="5" /></g>
      <rect x="24" y="24" width="150" height="46" rx="12" fill="#fcfaf6" /><text x="40" y="44" fontSize="11" fontWeight="700" fill="#16224a">Nearest maternity</text><text x="40" y="60" fontSize="12" fill="#5b6a85">12 min · 4.1 km</text>
    </svg>
  );
}

export function Arch({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("relative overflow-hidden rounded-t-[999px] rounded-b-[28px]", className)}>{children}</div>;
}
