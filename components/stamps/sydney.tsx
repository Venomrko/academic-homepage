export function StampSydney() {
  return (
    <g stroke="var(--stamp-ink)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      {/* A low sunrise behind three rounded shells */}
      <path d="M21 43 A7 7 0 0 1 35 43 Z" fill="var(--stamp-accent)" stroke="var(--stamp-ink)" strokeWidth="1.4" />
      <path d="M19 43 H37 M28 32 V29 M20.5 36 L18.5 34 M35.5 36 L37.5 34" fill="none" strokeWidth="1.4" />

      {/* Broad shell roofs with curved ribs, set on one shared platform */}
      <path d="M23 70 C23 56 30 43 43 36 C40 48 38 59 38 70" fill="none" strokeWidth="2.8" />
      <path d="M40 70 C41 52 51 37 65 30 C62 46 60 58 61 70" fill="none" strokeWidth="2.8" />
      <path d="M60 70 C61 56 68 44 78 38 C75 50 74 60 75 70" fill="none" strokeWidth="2.8" />
      <path d="M28 68 C31 56 36 47 41 41 M46 68 C49 54 56 41 63 34 M65 68 C67 57 72 48 76 43" fill="none" strokeWidth="1.2" opacity="0.8" />
      <path d="M21 74 C38 71 63 71 80 74" fill="none" strokeWidth="2.5" />
    </g>
  );
}
