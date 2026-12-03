type Props = { className?: string; color?: string };

const STEMS = [
  "M70 400 C 72 300, 78 200, 96 70",
  "M72 330 C 52 270, 36 220, 22 160",
  "M76 260 C 100 220, 122 190, 142 140",
  "M84 180 C 70 150, 62 125, 56 92",
  "M90 130 C 104 110, 114 96, 122 66",
];

const CLUSTERS: Array<[number, number, number]> = [
  [96, 66, 1.1],
  [22, 156, 1],
  [142, 136, 1],
  [56, 88, 0.85],
  [122, 62, 0.8],
  [40, 210, 0.6],
  [118, 196, 0.6],
];

const OFFSETS: Array<[number, number, number]> = [
  [0, 0, 3.2],
  [-7, -5, 2.6],
  [6, -7, 2.4],
  [-3, -12, 2.2],
  [9, 2, 2],
  [-9, 4, 2],
  [3, 8, 1.8],
  [12, -5, 1.6],
  [-12, -9, 1.6],
];

/** Ramo botânico (gipsofila) para decorar a seção Travessias. */
export function Ramo({ className = "", color = "#B8976A" }: Props) {
  return (
    <svg viewBox="0 0 170 400" className={className} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.1" strokeLinecap="round">
        {STEMS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {CLUSTERS.map(([cx, cy, s], i) => (
        <g key={i} fill={color}>
          {OFFSETS.map(([dx, dy, r], j) => (
            <g key={j}>
              <line
                x1={cx}
                y1={cy + 6 * s}
                x2={cx + dx * s}
                y2={cy + dy * s}
                stroke={color}
                strokeWidth="0.6"
              />
              <circle cx={cx + dx * s} cy={cy + dy * s} r={r * s} />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
