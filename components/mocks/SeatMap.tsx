type Ring = { inner: [number, number]; outer: [number, number]; count: number; offset: number };

const CX = 200;
const CY = 140;

const RINGS: Ring[] = [
  { inner: [92, 52], outer: [128, 80], count: 18, offset: 0 },
  { inner: [134, 86], outer: [176, 118], count: 22, offset: 0.5 },
];

const SCALE = ["#10b981", "#5cc98f", "#f5b700", "#f59e0b", "#f97316", "#f43f5e"];

function point(rx: number, ry: number, t: number) {
  return `${(CX + rx * Math.cos(t)).toFixed(1)},${(CY + ry * Math.sin(t)).toFixed(1)}`;
}

function segment(ring: Ring, i: number) {
  const gap = 0.022;
  const step = (Math.PI * 2) / ring.count;
  const t0 = (i + ring.offset) * step + gap;
  const t1 = (i + 1 + ring.offset) * step - gap;
  const n = 6;
  const outer: string[] = [];
  const inner: string[] = [];
  for (let k = 0; k <= n; k++) {
    const t = t0 + ((t1 - t0) * k) / n;
    outer.push(point(ring.outer[0], ring.outer[1], t));
    inner.unshift(point(ring.inner[0], ring.inner[1], t));
  }
  return `M${outer.join(" L")} L${inner.join(" L")} Z`;
}

/** Deterministic pseudo-price so server and client render the same map. */
function priceIndex(ringIndex: number, i: number, count: number) {
  const angle = (i / count) * Math.PI * 2;
  const sideline = Math.abs(Math.sin(angle));
  const noise = ((i * 37 + ringIndex * 11) % 7) / 7;
  const v = sideline * 0.65 + noise * 0.35 - ringIndex * 0.18;
  return Math.max(0, Math.min(SCALE.length - 1, Math.round(v * (SCALE.length - 1))));
}

export function SeatMap({
  className,
  highlight = true,
  animated = true,
}: {
  className?: string;
  highlight?: boolean;
  animated?: boolean;
}) {
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="Illustrative stadium seat map coloured by price">
      <ellipse cx={CX} cy={CY} rx={186} ry={128} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
      {RINGS.map((ring, r) =>
        Array.from({ length: ring.count }, (_, i) => {
          const idx = priceIndex(r, i, ring.count);
          const isHot = highlight && r === 0 && i === 14;
          return (
            <path
              key={`${r}-${i}`}
              d={segment(ring, i)}
              fill={SCALE[idx]}
              fillOpacity={isHot ? 1 : 0.82}
              stroke={isHot ? "#ffffff" : "rgba(12,13,16,0.55)"}
              strokeWidth={isHot ? 2 : 1}
              className={animated && (i + r) % 5 === 0 ? "animate-shimmer" : undefined}
              style={animated ? { animationDelay: `${(i % 6) * 0.7}s` } : undefined}
            />
          );
        }),
      )}
      <rect x={CX - 78} y={CY - 42} width={156} height={84} rx={10} fill="#1f6b3a" />
      <rect x={CX - 70} y={CY - 35} width={140} height={70} rx={4} fill="none" stroke="rgba(255,255,255,0.5)" />
      <line x1={CX} y1={CY - 35} x2={CX} y2={CY + 35} stroke="rgba(255,255,255,0.5)" />
      <circle cx={CX} cy={CY} r={11} fill="none" stroke="rgba(255,255,255,0.5)" />
    </svg>
  );
}

export const priceScale = SCALE;
