export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="19" fill="#16224a" />
      <path d="M20 8c6.2 0 10 4.6 10 10.4 0 6.7-4.6 11.6-10 13.6-5.4-2-10-6.9-10-13.6C10 12.6 13.8 8 20 8Z" fill="#ea7458" />
      <circle cx="20" cy="19.5" r="4.4" fill="#f7f1e8" />
      <path d="M8 31.5c3.6-2.6 8-3.8 12-3.8s8.4 1.2 12 3.8" stroke="#b7aadb" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}
