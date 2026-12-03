type Props = {
  className?: string;
  color?: string;
  /** cor do miolo (fundo do selo); use "none" para transparente */
  fill?: string;
};

const RADIUS = 74;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function leaf(y: number, side: "l" | "r") {
  const d = side === "l" ? -1 : 1;
  return `M100 ${y} C ${100 + 8 * d} ${y - 1}, ${100 + 14 * d} ${y - 5}, ${100 + 15 * d} ${y - 12} C ${100 + 8 * d} ${y - 11}, ${100 + 2 * d} ${y - 6}, 100 ${y} Z`;
}

/**
 * Selo circular do Travessias: texto curvo em rotação contínua e lenta,
 * ramo botânico fixo no centro.
 */
export function SeloTravessias({ className = "", color = "#C84B31", fill = "none" }: Props) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Selo Travessias — Grupo vivencial para adolescentes">
      <defs>
        <path
          id="selo-circulo"
          d={`M100,100 m-${RADIUS},0 a${RADIUS},${RADIUS} 0 1,1 ${RADIUS * 2},0 a${RADIUS},${RADIUS} 0 1,1 -${RADIUS * 2},0`}
        />
      </defs>

      {fill !== "none" && <circle cx="100" cy="100" r="96" fill={fill} />}

      <g
        className="animate-spin-slow motion-reduce:animate-none"
        style={{ transformOrigin: "100px 100px", transformBox: "view-box" }}
      >
        <text
          fill={color}
          style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 500 }}
        >
          <textPath href="#selo-circulo" textLength={CIRCUMFERENCE - 2} lengthAdjust="spacing">
            GRUPO VIVENCIAL • PARA ADOLESCENTES •
          </textPath>
        </text>
      </g>

      <g fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M100 136 L100 80" />
        <path d={leaf(126, "l")} />
        <path d={leaf(126, "r")} />
        <path d={leaf(112, "l")} />
        <path d={leaf(112, "r")} />
        <path d={leaf(98, "l")} />
        <path d={leaf(98, "r")} />
        <path d="M100 82 C 95.5 76, 95.5 69, 100 62 C 104.5 69, 104.5 76, 100 82 Z" />
      </g>
    </svg>
  );
}
