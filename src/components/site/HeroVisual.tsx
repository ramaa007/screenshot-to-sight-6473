/**
 * Abstract architectural composition built from the angular planes of the TabKey mark.
 * Layers carry `data-depth` for parallax; `.hv-plane`, `.hv-line` and `.hv-fade`
 * are assembled by the hero timeline.
 */

type PlaneProps = {
  points: string;
  fill?: string;
  className?: string;
  fx: number;
  fy: number;
  opacity?: number;
};

function Plane({ points, fill, className, fx, fy, opacity }: PlaneProps) {
  return (
    <polygon
      points={points}
      data-fx={fx}
      data-fy={fy}
      {...(fill ? { fill } : {})}
      {...(opacity !== undefined ? { fillOpacity: opacity } : {})}
      className={`hv-plane ${className ?? ""}`}
    />
  );
}

function Line({ d, className }: { d: string; className?: string }) {
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={`hv-line fill-none ${className ?? "stroke-line-strong"}`}
      vectorEffect="non-scaling-stroke"
    />
  );
}

const TICKS: ReadonlyArray<readonly [number, number]> = [
  [330, 170],
  [900, 170],
  [345, 880],
  [905, 880],
  [650, 440],
];

const PIXELS: ReadonlyArray<readonly [number, number, number]> = [
  [100, 150, 1],
  [58, 116, 0.75],
  [112, 100, 0.9],
  [160, 78, 0.55],
  [70, 198, 0.6],
  [26, 160, 0.35],
  [204, 112, 0.3],
];

export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="hv-lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--cyan)" }} />
          <stop offset="1" style={{ stopColor: "var(--blue)" }} />
        </linearGradient>
        <linearGradient id="hv-lit-soft" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--cyan)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--blue)" }} />
          <stop offset="1" style={{ stopColor: "var(--blue)", stopOpacity: 0.55 }} />
        </linearGradient>
        <linearGradient id="hv-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--steel)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--graphite)" }} />
          <stop offset="1" style={{ stopColor: "var(--background)" }} />
        </linearGradient>
        <linearGradient id="hv-metal-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--graphite)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--steel)" }} />
          <stop offset="1" style={{ stopColor: "var(--surface)" }} />
        </linearGradient>
        <radialGradient id="hv-light" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" style={{ stopColor: "var(--blue)", stopOpacity: 0.28 }} />
          <stop offset="0.6" style={{ stopColor: "var(--blue)", stopOpacity: 0.06 }} />
          <stop offset="1" style={{ stopColor: "var(--blue)", stopOpacity: 0 }} />
        </radialGradient>
        <filter id="hv-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>

      {/* Atmosphere */}
      <g data-depth="0.25">
        <ellipse cx="560" cy="500" rx="620" ry="520" fill="url(#hv-light)" className="hv-fade" />
      </g>

      {/* Construction lines */}
      <g data-depth="0.45">
        <Line d="M-400 170H1400" />
        <Line d="M-400 880H1400" />
        <Line d="M-400 290H1400" className="stroke-line" />
        <Line d="M330 -200V1200" className="stroke-line" />
        <Line d="M900 -200V1200" className="stroke-line" />
        <Line d="M1056 -30 190 1078" />
        <Line d="M500 181 1020 1078" className="stroke-line" />
        <circle
          cx="560"
          cy="525"
          r="430"
          className="hv-fade fill-none stroke-line-strong"
          strokeDasharray="2 12"
          vectorEffect="non-scaling-stroke"
        />
        {TICKS.map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            d={`M${x - 9} ${y}H${x + 9}M${x} ${y - 9}V${y + 9}`}
            className="hv-fade fill-none stroke-cyan"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>

      {/* Ghost planes: the same structure, further back */}
      <g data-depth="0.7">
        <g transform="translate(-120 -52) scale(1.16)" className="fill-none stroke-line-strong">
          <Line d="M140 170H720L620 290H215Z" />
          <Line d="M740 170H900L345 880Z" />
          <Line d="M575 520 650 440 905 880H770Z" className="stroke-line" />
        </g>
      </g>

      {/* Graphite planes */}
      <g data-depth="1">
        <g filter="url(#hv-shadow)" className="hv-fade" opacity="0.75">
          <polygon points="370,340 490,340 360,930" className="fill-background" />
          <polygon points="615,570 690,490 945,930 810,930" className="fill-background" />
          <polygon points="780,220 940,220 385,930" className="fill-background" />
        </g>
        <Plane points="330,290 450,290 318,880" fill="url(#hv-metal)" fx={-60} fy={90} />
        <Plane points="330,290 372,290 318,880" className="fill-steel" opacity={0.35} fx={-60} fy={90} />
        <Plane points="575,520 650,440 905,880 770,880" fill="url(#hv-metal-b)" fx={120} fy={80} />
        <Plane points="650,440 905,880 858,880" className="fill-foreground" opacity={0.1} fx={120} fy={80} />
      </g>

      {/* Lit planes */}
      <g data-depth="1.3">
        <Plane points="140,170 720,170 620,290 215,290" fill="url(#hv-lit)" fx={-140} fy={-50} />
        <Plane points="140,170 470,290 215,290" className="fill-blue" opacity={0.6} fx={-140} fy={-50} />
        <Plane points="740,170 900,170 345,880" fill="url(#hv-lit-soft)" fx={150} fy={-110} />
        <Plane points="838,170 900,170 345,880" className="fill-background" opacity={0.28} fx={150} fy={-110} />
        <Plane points="392,880 520,722 562,765 470,880" fill="url(#hv-lit)" fx={-40} fy={120} />
      </g>

      {/* Annotations */}
      <g data-depth="1.7">
        {PIXELS.map(([x, y, o]) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="24"
            height="24"
            data-fx={-40}
            data-fy={-24}
            fillOpacity={o}
            className="hv-plane fill-cyan"
          />
        ))}
        <Line d="M140 132H720M140 122V142M720 122V142" className="stroke-foreground/40" />
        <g className="hv-fade fill-muted-foreground font-mono text-[13px] tracking-[0.18em]">
          <text x="140" y="112">
            PLANE A / 580
          </text>
          <text x="924" y="164">
            TK—01
          </text>
          <text x="672" y="436">
            52°
          </text>
          <text x="362" y="916">
            27.4698° S · 153.0251° E
          </text>
        </g>
      </g>
    </svg>
  );
}
