export function StampSydney() {
  return (
    <g stroke="var(--stamp-ink)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      {/* Sunrise in the open harbor sky on the upper right */}
      <path d="M66 33 A5.8 5.8 0 0 1 77.6 33 Z" fill="var(--stamp-accent)" stroke="var(--stamp-ink)" strokeWidth="1.4" />
      <path d="M64 33 H79.6 M71.8 23.8 V21 M65.5 26.8 L63.6 25 M78.1 26.8 L80 25" fill="none" strokeWidth="1.4" />

      {/* Opposing right shell flaring outward to the right */}
      <path
        d="M53 69 C57 54 69 48 83 51 C78 58 74 64 70 69 Z"
        fill="var(--stamp-plate, var(--stamp-bg))"
        strokeWidth="2.3"
      />

      {/* Three interlocking billowing spherical shells flaring outward to the left */}
      <path
        d="M29 69 C25 63 20 57 16 52 C28 50 37 56 42 69 Z"
        fill="var(--stamp-plate, var(--stamp-bg))"
        strokeWidth="2.3"
      />
      <path
        d="M37 69 C33 60 29 51 25 43 C40 43 49 53 53 69 Z"
        fill="var(--stamp-plate, var(--stamp-bg))"
        strokeWidth="2.3"
      />
      <path
        d="M46 69 C43 56 39 44 35 33 C55 36 65 50 66 69 Z"
        fill="var(--stamp-plate, var(--stamp-bg))"
        strokeWidth="2.4"
      />

      {/* Stepped Bennelong Point concrete podium */}
      <line x1="21" y1="69" x2="79" y2="69" strokeWidth="2.2" />
      <line x1="16" y1="74" x2="84" y2="74" strokeWidth="2.4" />
    </g>
  );
}
