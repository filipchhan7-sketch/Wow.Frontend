/** Tiny trend line for the KPI tiles. Plain SVG, so eight of them cost next to nothing to render. */
export function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const W = 80;
  const H = 40;
  const max = Math.max(...data, 0);
  const min = Math.min(...data, 0);
  const points = data.map((v, i) => [
    data.length > 1 ? (i / (data.length - 1)) * W : W / 2,
    H - 2 - ((v - min) / (max - min || 1)) * (H - 4),
  ]);
  const line = points.map(([x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = points[i - 1];
    const mid = (px + x) / 2;
    return `C${mid},${py} ${mid},${y} ${x},${y}`;
  }).join(' ');

  return (
    <svg aria-hidden viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-10 w-full">
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} /><stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {points.length > 1 && (
        <>
          <path d={`${line} L${W},${H} L0,${H} Z`} fill={`url(#spark-${id})`} />
          <path d={line} fill="none" stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" />
        </>
      )}
    </svg>
  );
}
