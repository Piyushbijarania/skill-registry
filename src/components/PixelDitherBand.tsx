/**
 * Deterministic pixel-dithered transition band between light (#fafafa),
 * dark (#111216), and copper (#c85a17) sections.
 */
export function PixelDitherBand({
  from,
  to,
  accent = '#e07a2b',
}: {
  from: string;
  to: string;
  accent?: string;
}) {
  // Deterministic pseudo-random pattern so SSR and client match 100%
  const cols = 72;
  const rows = 8;
  const pixels: Array<{ x: number; y: number; fill: string; opacity: number }> = [];

  for (let r = 0; r < rows; r++) {
    const progress = r / (rows - 1);
    for (let c = 0; c < cols; c++) {
      const hash = ((r * 37 + c * 17) ^ (r * c)) % 100;
      if (r < 3 && hash < (1 - progress) * 55) {
        pixels.push({ x: c * 10, y: r * 10, fill: accent, opacity: 0.35 + (hash % 40) / 100 });
      } else if (r >= 2 && r <= 5 && hash < 75) {
        pixels.push({
          x: c * 10,
          y: r * 10,
          fill: hash % 3 === 0 ? to : accent,
          opacity: 0.7 + (hash % 30) / 100,
        });
      } else if (r > 4 && hash < progress * 85) {
        pixels.push({ x: c * 10, y: r * 10, fill: to, opacity: 0.9 });
      }
    }
  }

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox={`0 0 ${cols * 10} ${rows * 10}`}
        preserveAspectRatio="none"
        className="w-full h-14 sm:h-20 block"
      >
        <rect x="0" y={rows * 6} width={cols * 10} height={rows * 4} fill={to} />
        {pixels.map((p, i) => (
          <rect
            key={i}
            x={p.x}
            y={p.y}
            width="10"
            height="10"
            fill={p.fill}
            opacity={p.opacity}
          />
        ))}
      </svg>
    </div>
  );
}
