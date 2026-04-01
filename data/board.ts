// ─────────────────────────────────────────────────────────────────────────────
// Journey Board Data — 12 cells, 3×4 snake-path grid
//
// TO UPDATE CONTENT: edit the `content` field of any cell below.
// TO ADD AN SVG ICON: set `svgPath` to "/svgs/<filename>.svg" once generated.
// Push to GitHub and the site auto-deploys.
// ─────────────────────────────────────────────────────────────────────────────

export type CellGroup = "start" | "china" | "us" | "cities" | "world" | "end";

export interface JourneyCell {
  id: string;
  position: number; // 1–12 (snake order)
  label: string;
  group: CellGroup;
  emoji: string;
  years?: string;
  content: string;
  svgPath?: string; // e.g. "/svgs/cell-shenzhen.svg" — leave undefined until ready
}

// Gradient pairs for each group [top color, bottom color]
export const GROUP_GRADIENTS: Record<CellGroup, [string, string]> = {
  start:  ["#F59E0B", "#FCD34D"],
  china:  ["#E05D44", "#F28B74"],
  us:     ["#7C3AED", "#A78BFA"],
  cities: ["#2563EB", "#60A5FA"],
  world:  ["#059669", "#34D399"],
  end:    ["#EC4899", "#8B5CF6"],
};

// Maps position 1–12 to { col, row } (0-indexed) for CSS grid placement.
// Snake path: bottom row L→R, middle row R→L, top row L→R.
export function cellGridPos(pos: number): { col: number; row: number } {
  if (pos <= 4)  return { col: pos - 1,        row: 2 }; // bottom L→R
  if (pos <= 8)  return { col: 3 - (pos - 5),  row: 1 }; // middle R→L
  return               { col: pos - 9,          row: 0 }; // top L→R
}

// ─────────────────────────────────────────────────────────────────────────────
// BOARD CONTENT — edit `content` to fill in your story for each stop.
// ─────────────────────────────────────────────────────────────────────────────
export const journeyCells: JourneyCell[] = [
  {
    id: "start",
    position: 1,
    label: "START",
    group: "start",
    emoji: "🚀",
    svgPath: "/svgs/cell-start.svg",
    content: "[to be filled]",
  },
  {
    id: "shenzhen",
    position: 2,
    label: "Shenzhen",
    group: "china",
    emoji: "🏙️",
    years: "2002–2016",
    svgPath: "/svgs/cell-shenzhen.svg",
    content: "[to be filled]",
  },
  {
    id: "beijing",
    position: 3,
    label: "Beijing",
    group: "china",
    emoji: "🏯",
    years: "2016–2019",
    svgPath: "/svgs/cell-beijing.svg",
    content: "[to be filled]",
  },
  {
    id: "leaving",
    position: 4,
    label: "Leaving Home",
    group: "us",
    emoji: "✈️",
    years: "2019",
    svgPath: "/svgs/cell-leaving.svg",
    content: "[to be filled]",
  },
  {
    id: "claremont",
    position: 5,
    label: "Claremont",
    group: "us",
    emoji: "🌅",
    years: "2019–2023",
    svgPath: "/svgs/cell-claremont.svg",
    content: "[to be filled]",
  },
  {
    id: "sparkathon",
    position: 6,
    label: "Sparkathon",
    group: "us",
    emoji: "⚡",
    years: "2022",
    // svgPath: "/svgs/cell-sparkathon.svg", — regenerate on quiver.ai and uncomment
    content: "[to be filled]",
  },
  {
    id: "newyork",
    position: 7,
    label: "New York",
    group: "cities",
    emoji: "🗽",
    svgPath: "/svgs/cell-newyork.svg",
    content: "[to be filled]",
  },
  {
    id: "sf",
    position: 8,
    label: "San Francisco",
    group: "cities",
    emoji: "🌁",
    svgPath: "/svgs/cell-sf.svg",
    content: "[to be filled]",
  },
  {
    id: "chicago",
    position: 9,
    label: "Chicago",
    group: "cities",
    emoji: "💨",
    svgPath: "/svgs/cell-chicago.svg",
    content: "[to be filled]",
  },
  {
    id: "world",
    position: 10,
    label: "30+ Countries",
    group: "world",
    emoji: "🎒",
    svgPath: "/svgs/cell-world.svg",
    content: "[to be filled]",
  },
  {
    id: "writing",
    position: 11,
    label: "The Writing",
    group: "world",
    emoji: "✍️",
    // svgPath: "/svgs/cell-writing.svg", — generate on quiver.ai and uncomment
    content: "[to be filled]",
  },
  {
    id: "next",
    position: 12,
    label: "NEXT",
    group: "end",
    emoji: "✨",
    // svgPath: "/svgs/cell-next.svg", — generate on quiver.ai and uncomment
    content: "[to be filled]",
  },
];
