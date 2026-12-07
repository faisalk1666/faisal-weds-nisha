import { useId } from 'react';

/** Points for an n-pointed star polygon. */
export const starPoints = (cx: number, cy: number, R: number, r: number, n = 8) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI / n) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? R : r;
    return `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

/** Tileable Islamic geometric lattice of 8-pointed stars (Khatam). */
export function GeometricPattern({
  className = '',
  color = '#C9A45C',
  opacity = 0.12,
  size = 72,
}: {
  className?: string;
  color?: string;
  opacity?: number;
  size?: number;
}) {
  const id = useId().replace(/:/g, '');
  const c = size / 2;
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={`geo-${id}`} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="0.8" opacity={opacity}>
            <polygon points={starPoints(c, c, size * 0.36, size * 0.2)} />
            <rect x={c - size * 0.18} y={c - size * 0.18} width={size * 0.36} height={size * 0.36} transform={`rotate(45 ${c} ${c})`} />
            <polygon points={starPoints(0, 0, size * 0.16, size * 0.08)} />
            <polygon points={starPoints(size, 0, size * 0.16, size * 0.08)} />
            <polygon points={starPoints(0, size, size * 0.16, size * 0.08)} />
            <polygon points={starPoints(size, size, size * 0.16, size * 0.08)} />
            <line x1="0" y1={c} x2={c - size * 0.36} y2={c} />
            <line x1={c + size * 0.36} y1={c} x2={size} y2={c} />
            <line x1={c} y1="0" x2={c} y2={c - size * 0.36} />
            <line x1={c} y1={c + size * 0.36} x2={c} y2={size} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#geo-${id})`} />
    </svg>
  );
}

export function EightPointStar({ className = '', filled = false }: { className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon
        points={starPoints(50, 50, 48, 30)}
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
      />
      <polygon points={starPoints(50, 50, 26, 16)} fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Rotating medallion: layered stars and rings. */
export function Medallion({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="96" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="88" strokeWidth="0.4" strokeDasharray="2 4" />
        <polygon points={starPoints(100, 100, 84, 62, 16)} strokeWidth="0.6" />
        <polygon points={starPoints(100, 100, 64, 40, 8)} strokeWidth="0.8" />
        <rect x="55" y="55" width="90" height="90" strokeWidth="0.5" />
        <rect x="55" y="55" width="90" height="90" strokeWidth="0.5" transform="rotate(45 100 100)" />
      </g>
    </svg>
  );
}

/** Pointed Islamic arch outline (mihrab silhouette). */
export function ArchFrame({ className = '', strokeWidth = 1.2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="none" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
        <path
          d="M4 298 V118 C4 62 58 30 100 4 C142 30 196 62 196 118 V298"
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M14 298 V122 C14 72 64 42 100 16 C136 42 186 72 186 122 V298"
          strokeWidth={strokeWidth * 0.5}
          vectorEffect="non-scaling-stroke"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}

export function OrnamentDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-current sm:w-20" />
      <svg viewBox="0 0 60 20" className="h-4 w-12">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M0 10 H18" />
          <path d="M42 10 H60" />
          <polygon points={starPoints(30, 10, 9, 5)} />
          <circle cx="30" cy="10" r="1.6" fill="currentColor" />
          <circle cx="21" cy="10" r="1" fill="currentColor" />
          <circle cx="39" cy="10" r="1" fill="currentColor" />
        </g>
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-current sm:w-20" />
    </div>
  );
}

/** Decorative corner flourish for framed cards. */
export function CornerFlourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M2 58 V18 C2 9 9 2 18 2 H58" />
        <path d="M8 58 V22 C8 14 14 8 22 8 H58" opacity="0.5" />
        <polygon points={starPoints(18, 18, 6, 3)} fill="currentColor" opacity="0.8" />
      </g>
    </svg>
  );
}
