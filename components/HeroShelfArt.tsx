// Decorative line-art retail shelf for the hero's left panel. Purely visual.

type Kind = "box" | "bottle" | "jar" | "can";
type Product = [kind: Kind, x: number, w: number, h: number, accent?: boolean];

const SHELVES: { y: number; products: Product[] }[] = [
  {
    y: 66,
    products: [
      ["bottle", 12, 22, 52],
      ["bottle", 40, 22, 52],
      ["box", 72, 46, 40],
      ["box", 122, 46, 40],
      ["jar", 182, 34, 36],
      ["jar", 222, 34, 36],
      ["can", 270, 20, 30],
      ["can", 294, 20, 30],
      ["can", 318, 20, 30],
      ["bottle", 356, 22, 54],
      ["box", 392, 58, 46],
      ["jar", 464, 34, 36],
      ["bottle", 512, 22, 52],
      ["box", 546, 40, 34],
    ],
  },
  {
    y: 136,
    products: [
      ["box", 10, 52, 44],
      ["box", 66, 52, 44],
      ["can", 130, 20, 30],
      ["can", 154, 20, 30],
      ["bottle", 190, 22, 54],
      ["bottle", 218, 22, 54],
      ["bottle", 246, 22, 54],
      ["jar", 284, 34, 36],
      ["box", 332, 42, 50, true],
      ["jar", 390, 34, 36],
      ["can", 440, 20, 30],
      ["can", 464, 20, 30],
      ["box", 500, 56, 42],
      ["bottle", 566, 22, 52],
    ],
  },
];

function shape([kind, x, w, h]: Product, y: number) {
  switch (kind) {
    case "box":
      return <rect x={x} y={y - h} width={w} height={h} />;
    case "can":
      return (
        <>
          <rect x={x} y={y - h} width={w} height={h} rx={2} />
          <line x1={x} y1={y - h + 5} x2={x + w} y2={y - h + 5} />
        </>
      );
    case "jar":
      return (
        <>
          <rect x={x} y={y - h + 6} width={w} height={h - 6} rx={4} />
          <rect x={x + 3} y={y - h} width={w - 6} height={6} rx={1} />
        </>
      );
    case "bottle": {
      const body = h * 0.62;
      const shoulder = h * 0.12;
      return (
        <path
          d={`M${x} ${y}V${y - body}L${x + w * 0.3} ${y - body - shoulder}V${y - h}H${x + w * 0.7}V${y - body - shoulder}L${x + w} ${y - body}V${y}Z`}
        />
      );
    }
  }
}

export default function HeroShelfArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 144"
      className={`block w-full h-auto ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hero-shelf-fade-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.6" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="hero-shelf-fade">
          <rect width="600" height="144" fill="url(#hero-shelf-fade-grad)" />
        </mask>
      </defs>
      <g
        mask="url(#hero-shelf-fade)"
        fill="none"
        stroke="var(--color-brand-dim-grey)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        {SHELVES.map(({ y, products }) => (
          <g key={y}>
            {products.map((p) => (
              <g
                key={p[1]}
                {...(p[4] && {
                  fill: "var(--color-brand-red)",
                  stroke: "var(--color-brand-red)",
                  strokeOpacity: 1,
                })}
              >
                {shape(p, y)}
              </g>
            ))}
            {/* plank */}
            <line x1="0" y1={y} x2="600" y2={y} vectorEffect="non-scaling-stroke" />
            <line x1="0" y1={y + 6} x2="600" y2={y + 6} vectorEffect="non-scaling-stroke" />
          </g>
        ))}
      </g>
    </svg>
  );
}
