export function StampFuji() {
  return (
    <g stroke="var(--stamp-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Terracotta dawn sun above the summit */}
      <circle cx="50" cy="25" r="7.2" fill="var(--stamp-accent)" />
      <circle cx="50" cy="25" r="7.2" fill="none" stroke="var(--stamp-ink)" strokeWidth="1.6" />

      {/* Iconic Mount Fuji conical silhouette */}
      <path
        d="M22 74 C35 72 42 54 46 37 L54 37 C58 54 65 72 78 74"
        fill="none"
        strokeWidth="2.6"
      />

      {/* Hand-drawn snowcap crest */}
      <path
        d="M44 47 C46 50 48 45 50 49 C52 45 54 50 56 47"
        fill="none"
        strokeWidth="2"
      />

      {/* Stylized drifting cloud in the left sky */}
      <path
        d="M17.5 52.5 C17.5 50.2 19.4 48.8 21.6 49.3 C22.8 46.8 26.6 46.8 28 49.2 C30.3 49 32 50.5 32 52.3 C32 53.9 30.8 55 29 55 H20.2 C18.6 55 17.5 53.9 17.5 52.5 Z"
        fill="none"
        stroke="var(--stamp-ink)"
        strokeWidth="1.8"
      />

      {/* Calm lake ripple beneath the mountain */}
      <path
        d="M25 80 Q37.5 78 50 80 T75 80"
        fill="none"
        strokeWidth="1.9"
      />
    </g>
  );
}
