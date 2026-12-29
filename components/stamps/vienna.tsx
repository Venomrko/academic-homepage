export function StampVienna() {
  return (
    <g stroke="var(--stamp-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Gentle Alpine mountain peaks in background */}
      <path
        d="M18 74 Q26 56 34 44 Q41 51 47 57 Q58 43 67 33 Q75 50 82 74"
        fill="none"
        strokeWidth="1.8"
        opacity="0.58"
      />

      {/* Slender Austrian lakeside church spire (Hallstatt motif) */}
      <path
        d="M37 74 V48 L42 26 L47 48 V74 Z"
        fill="var(--stamp-plate, var(--stamp-bg))"
        strokeWidth="2.4"
      />
      <line x1="35.5" y1="48" x2="48.5" y2="48" strokeWidth="1.8" />

      {/* Spire steeple cross finial */}
      <line x1="42" y1="21" x2="42" y2="26" strokeWidth="1.9" />
      <line x1="39.5" y1="23" x2="44.5" y2="23" strokeWidth="1.9" />

      {/* Terracotta tower clock disc */}
      <circle cx="42" cy="56" r="3" fill="var(--stamp-accent)" strokeWidth="1.4" />

      {/* Lakeside shoreline & spire reflection */}
      <line x1="20" y1="74" x2="80" y2="74" strokeWidth="2.1" />
      <line x1="33" y1="79.5" x2="51" y2="79.5" strokeWidth="1.7" />
      <line x1="38" y1="83.5" x2="46" y2="83.5" strokeWidth="1.5" />
    </g>
  );
}
