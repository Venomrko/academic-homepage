import { StampCognitive } from './stamps/cognitive';
import { StampInference } from './stamps/inference';
import { StampVerification } from './stamps/verification';
import { StampSurprise } from './stamps/surprise';
import { StampEmpirical } from './stamps/empirical';
import { StampLattice } from './stamps/lattice';
import { StampFuji } from './stamps/fuji';
import { StampOkinawa } from './stamps/okinawa';
import { StampVienna } from './stamps/vienna';
import { StampSeoul } from './stamps/seoul';
import { StampEurope } from './stamps/europe';
import { StampJournal } from './stamps/journal';
import { StampSydney } from './stamps/sydney';

import type { SVGProps } from 'react';

export type ConceptStampVariant =
  | 'cognitive'
  | 'inference'
  | 'verification'
  | 'surprise'
  | 'empirical'
  | 'lattice'
  | 'fuji'
  | 'okinawa'
  | 'vienna'
  | 'seoul'
  | 'europe'
  | 'journal'
  | 'sydney';

export function getStampVariantForSlug(slug?: string): ConceptStampVariant {
  if (!slug) return 'lattice';
  // Travel & life essays
  if (slug.includes('yokohama') || slug.includes('fuji')) return 'fuji';
  if (slug.includes('okinawa')) return 'okinawa';
  if (slug.includes('vienna') || slug.includes('hallstatt')) return 'vienna';
  if (slug.includes('seoul')) return 'seoul';
  if (slug.includes('bremen') || slug.includes('paris') || slug.includes('berlin')) return 'europe';
  if (slug.includes('australia-new-zealand') || slug.includes('aunz')) return 'sydney';
  if (slug.includes('working-notes') || slug.includes('small-things')) return 'journal';

  // Academic research notes
  if (slug.includes('cognitive') || slug.includes('cumulative')) return 'cognitive';
  if (slug.includes('inference') || slug.includes('geometric')) return 'inference';
  if (slug.includes('structured') || slug.includes('factual') || slug.includes('verification')) return 'verification';
  if (slug.includes('surprise') || slug.includes('prediction')) return 'surprise';
  if (slug.includes('experiment') || slug.includes('reproducible')) return 'empirical';
  return 'lattice';
}

export type ConceptStampShape = 'card' | 'postage';

function buildPostageStampPath() {
  const x0 = 2;
  const y0 = 2;
  const x1 = 86;
  const y1 = 108;
  const r = 3.2;
  const xs = [11, 22, 33, 44, 55, 66, 77];
  const ys = [11, 22, 33, 44, 55, 66, 77, 88, 99];
  const parts: string[] = [`M ${x0} ${y0}`];

  for (const cx of xs) {
    parts.push(`L ${cx - r} ${y0}`, `A ${r} ${r} 0 0 0 ${cx + r} ${y0}`);
  }
  parts.push(`L ${x1} ${y0}`);
  for (const cy of ys) {
    parts.push(`L ${x1} ${cy - r}`, `A ${r} ${r} 0 0 0 ${x1} ${cy + r}`);
  }
  parts.push(`L ${x1} ${y1}`);
  for (const cx of xs.toReversed()) {
    parts.push(`L ${cx + r} ${y1}`, `A ${r} ${r} 0 0 0 ${cx - r} ${y1}`);
  }
  parts.push(`L ${x0} ${y1}`);
  for (const cy of ys.toReversed()) {
    parts.push(`L ${x0} ${cy + r}`, `A ${r} ${r} 0 0 0 ${x0} ${cy - r}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

const POSTAGE_STAMP_PATH = buildPostageStampPath();

function renderMotif(variant: ConceptStampVariant) {
  switch (variant) {
    case 'cognitive': return <StampCognitive />;
    case 'inference': return <StampInference />;
    case 'verification': return <StampVerification />;
    case 'surprise': return <StampSurprise />;
    case 'empirical': return <StampEmpirical />;
    case 'lattice': return <StampLattice />;
    case 'fuji': return <StampFuji />;
    case 'okinawa': return <StampOkinawa />;
    case 'vienna': return <StampVienna />;
    case 'seoul': return <StampSeoul />;
    case 'europe': return <StampEurope />;
    case 'journal': return <StampJournal />;
    case 'sydney': return <StampSydney />;
  }
}

export function ConceptStamp({
  slug,
  variant,
  className = '',
  size = 'md',
  shape = 'card',
  ...props
}: {
  slug?: string;
  variant?: ConceptStampVariant;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  shape?: ConceptStampShape;
} & SVGProps<SVGSVGElement>) {
  const resolvedVariant = variant ?? getStampVariantForSlug(slug);
  const motif = renderMotif(resolvedVariant);

  if (shape === 'postage') {
    return (
      <div
        className={`concept-stamp stamp-shape-postage stamp-${resolvedVariant} stamp-size-${size} ${className}`.trim()}
        aria-hidden="true"
      >
        <svg viewBox="0 0 88 110" fill="none" {...props}>
          {/* Pure matte perforated stamp paper silhouette */}
          <path d={POSTAGE_STAMP_PATH} fill="var(--stamp-paper)" />

          {/* Flat matte color-block center */}
          <rect x="10.5" y="10.5" width="67" height="89" fill="var(--stamp-plate, var(--stamp-bg))" />

          {/* Motif centered inside vertical stamp plate */}
          <g transform="translate(44 55) scale(0.84) translate(-50 -50)">
            {motif}
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`concept-stamp stamp-${resolvedVariant} stamp-size-${size} ${className}`.trim()}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" fill="none" {...props}>
        {/* Full-bleed opaque stamp canvas */}
        <rect width="100" height="100" rx="14" fill="var(--stamp-bg)" />

        {/* Delicate notebook / archival grid */}
        <g stroke="var(--stamp-ink)" strokeWidth="0.8" opacity="0.14" strokeDasharray="2 4">
          <line x1="15" y1="25" x2="85" y2="25" />
          <line x1="15" y1="50" x2="85" y2="50" />
          <line x1="15" y1="75" x2="85" y2="75" />
          <line x1="25" y1="15" x2="25" y2="85" />
          <line x1="50" y1="15" x2="50" y2="85" />
          <line x1="75" y1="15" x2="75" y2="85" />
        </g>

        {/* Irregular Ivory Carrier Stamp (Anthropic cut-paper seal) */}
        <path
          d="M16 22 C32 14 68 15 84 22 C92 38 91 62 84 78 C68 86 32 85 16 78 C9 62 8 38 16 22 Z"
          fill="var(--stamp-carrier)"
          stroke="var(--stamp-ink)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.95"
        />

        {/* Motif Rendering */}
        {motif}
      </svg>
    </div>
  );
}
