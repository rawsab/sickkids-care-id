import type { ReactNode } from "react";
import { SK, tint } from "@/lib/brand";
import { ACTIVITY } from "@/lib/display";

// Decorative previews of each tool: simplified shapes, no text. Animated by HomeMotion via data-* hooks.
const OBJ = "[transform-box:fill-box] origin-center";
const BOTTOM = "[transform-box:fill-box] origin-bottom";

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 320 200"
      className="aspect-[8/5] w-full overflow-hidden rounded-xl bg-map-canvas ring-1 ring-border/60"
    >
      {children}
    </svg>
  );
}

const SearchBar = ({ x = 16, y = 14, w = 288 }) => (
  <g data-row>
    <rect x={x} y={y} width={w} height={28} rx={14} fill="#fff" stroke={tint(SK.charcoal, 0.15)} />
    <circle cx={x + 16} cy={y + 14} r={6} fill="none" stroke={SK.royal} strokeWidth={2} />
    <rect x={x + 32} y={y + 11} width={90} height={6} rx={3} fill={tint(SK.charcoal, 0.15)} />
  </g>
);

const LEVELS = [ACTIVITY.low.color, ACTIVITY.moderate.color, ACTIVITY.high.color, ACTIVITY.veryHigh.color];

export function MapThumb() {
  // 6 x 3 patch of areas; levels picked by hand so the colours read as a gradient across the map.
  const levels = [0, 1, 1, 2, 1, 0, 1, 2, 3, 2, 1, 1, 0, 1, 2, 2, 1, 0];
  return (
    <Frame>
      {levels.map((lv, i) => (
        <rect
          key={i}
          data-tile
          data-pulse={lv >= 2 ? "" : undefined}
          className={OBJ}
          x={20 + (i % 6) * 46}
          y={58 + Math.floor(i / 6) * 42}
          width={42}
          height={38}
          rx={8}
          fill={LEVELS[lv]}
        />
      ))}
      <SearchBar />
      <g data-bob>
        <g data-pin className={OBJ}>
          <path d="M162 134c0 12-14 24-14 24s-14-12-14-24a14 14 0 0 1 28 0Z" fill={SK.royal} stroke="#fff" strokeWidth={3} />
          <circle cx={148} cy={134} r={5} fill="#fff" />
        </g>
      </g>
    </Frame>
  );
}

export function KidsThumb() {
  const bars = [24, 38, 32, 50, 42, 58];
  return (
    <Frame>
      <SearchBar />
      {[0, 1].map((i) => (
        <g key={i} data-row>
          <rect x={16} y={52 + i * 36} width={288} height={30} rx={10} fill="#fff" />
          <circle cx={34} cy={67 + i * 36} r={9} fill={tint(SK.ocean, 0.3)} />
          <rect x={52} y={60 + i * 36} width={110 - i * 20} height={6} rx={3} fill={tint(SK.charcoal, 0.2)} />
          <rect x={52} y={71 + i * 36} width={70} height={5} rx={2.5} fill={tint(SK.charcoal, 0.1)} />
          <circle cx={282} cy={67 + i * 36} r={7} fill={i ? ACTIVITY.moderate.color : ACTIVITY.low.color} />
        </g>
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          data-bar
          className={BOTTOM}
          x={34 + i * 46}
          y={190 - h}
          width={32}
          height={h}
          rx={8}
          fill={i === bars.length - 1 ? SK.royal : tint(SK.ocean, 0.55)}
        />
      ))}
    </Frame>
  );
}

export function DashboardThumb() {
  return (
    <Frame>
      {[0, 1, 2].map((i) => (
        <rect key={i} data-row x={16 + i * 52} y={12} width={44} height={16} rx={8} fill={i === 0 ? SK.royal : "#fff"} stroke={tint(SK.charcoal, 0.15)} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} data-row>
          <rect x={16 + i * 98} y={38} width={92} height={38} rx={10} fill="#fff" />
          <rect x={26 + i * 98} y={47} width={40} height={5} rx={2.5} fill={tint(SK.charcoal, 0.2)} />
          <rect x={26 + i * 98} y={58} width={26} height={9} rx={4} fill={LEVELS[i + 1] ?? SK.royal} />
        </g>
      ))}
      <rect data-row x={16} y={86} width={288} height={102} rx={10} fill="#fff" />
      {[110, 134, 158].map((y) => (
        <line key={y} x1={30} x2={290} y1={y} y2={y} stroke={tint(SK.charcoal, 0.08)} />
      ))}
      <path data-line pathLength={1} strokeDasharray={1} fill="none" stroke={SK.royal} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" d="M30 168 L72 150 L114 156 L156 122 L198 130 L240 104 L290 112" />
      <path data-line pathLength={1} strokeDasharray={1} fill="none" stroke={SK.ocean} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" d="M30 174 L72 170 L114 164 L156 160 L198 150 L240 152 L290 138" />
    </Frame>
  );
}
