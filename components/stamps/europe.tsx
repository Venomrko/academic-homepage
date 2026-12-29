export function StampEurope() {
  return (
    <g stroke="var(--stamp-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Grand semicircular station gable & train hall arch (Bremen Hauptbahnhof) */}
      <path
        d="M26 76 V47 C26 31 74 31 74 47 V76"
        fill="none"
        strokeWidth="2.5"
      />
      <path
        d="M36 76 V54 C36 42 64 42 64 54 V76"
        fill="none"
        strokeWidth="2.2"
      />

      {/* Minimal arched glass-hall transom */}
      <line x1="36" y1="54" x2="64" y2="54" strokeWidth="1.6" />
      <line x1="50" y1="45" x2="50" y2="54" strokeWidth="1.5" />

      {/* Station facade clock */}
      <circle cx="50" cy="26.5" r="5.2" fill="var(--stamp-accent)" strokeWidth="1.7" />
      <path d="M50 26.5 V24 M50 26.5 L52.2 27.7" fill="none" strokeWidth="1.4" />

      {/* Base stone plinth */}
      <line x1="20" y1="76" x2="80" y2="76" strokeWidth="2.5" />
    </g>
  );
}
