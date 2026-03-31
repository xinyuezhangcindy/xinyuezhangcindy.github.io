export type SquareCategory =
  | "corner"
  | "china-shenzhen"
  | "china-beijing"
  | "transition"
  | "us-claremont"
  | "us-ny"
  | "us-sf"
  | "us-chi"
  | "travel"
  | "chance"
  | "community-chest";

export interface BoardSquare {
  id: string;
  position: number; // 0–39, clockwise from bottom-right corner
  label: string;
  sublabel?: string;
  category: SquareCategory;
  emoji?: string;
  years?: string;
  content: string; // hover text — update this anytime in this file
}

export const CATEGORY_COLORS: Record<SquareCategory, string> = {
  corner: "#1A1A1A",
  "china-shenzhen": "#C0392B",
  "china-beijing": "#E74C3C",
  transition: "#95A5A6",
  "us-claremont": "#C8A951",
  "us-ny": "#2C3E50",
  "us-sf": "#16A085",
  "us-chi": "#BF360C",
  travel: "#8E44AD",
  chance: "#F39C12",
  "community-chest": "#27AE60",
};

export type PopupSide = "up" | "down" | "left" | "right";

// Maps a 0–39 board position to a CSS grid coordinate (1-indexed).
// Clockwise from bottom-right: bottom row → left col → top row → right col.
export function positionToGrid(pos: number): { row: number; col: number } {
  if (pos === 0) return { row: 11, col: 11 };
  if (pos >= 1 && pos <= 9) return { row: 11, col: 11 - pos };
  if (pos === 10) return { row: 11, col: 1 };
  if (pos >= 11 && pos <= 19) return { row: 11 - (pos - 10), col: 1 };
  if (pos === 20) return { row: 1, col: 1 };
  if (pos >= 21 && pos <= 29) return { row: 1, col: pos - 19 };
  if (pos === 30) return { row: 1, col: 11 };
  if (pos >= 31 && pos <= 39) return { row: pos - 29, col: 11 };
  return { row: 1, col: 1 };
}

// Which direction the hover popup should appear relative to the square.
export function getPopupSide(position: number): PopupSide {
  if (position >= 1 && position <= 10) return "up";
  if (position >= 11 && position <= 19) return "right";
  if (position === 20) return "right";
  if (position >= 21 && position <= 30) return "down";
  if (position >= 31 && position <= 39) return "left";
  return "up";
}

// ─────────────────────────────────────────────
// BOARD CONTENT — edit `content` for any square to fill it in.
// All other fields (label, emoji, years) can be updated too.
// ─────────────────────────────────────────────
export const boardSquares: BoardSquare[] = [
  // ── BOTTOM ROW: right → left (positions 0–10) ── China Chapter ──
  {
    id: "go",
    position: 0,
    label: "GO",
    sublabel: "Shenzhen · Start",
    category: "corner",
    emoji: "🇨🇳",
    years: "2002",
    content: "[to be filled]",
  },
  {
    id: "shenzhen-roots",
    position: 1,
    label: "Shenzhen",
    sublabel: "Little World",
    category: "china-shenzhen",
    emoji: "🏘️",
    years: "2002–2008",
    content: "[to be filled]",
  },
  {
    id: "shenzhen-school",
    position: 2,
    label: "Shenzhen",
    sublabel: "School Days",
    category: "china-shenzhen",
    emoji: "📚",
    years: "2008–2014",
    content: "[to be filled]",
  },
  {
    id: "shenzhen-badminton",
    position: 3,
    label: "Shenzhen",
    sublabel: "Badminton",
    category: "china-shenzhen",
    emoji: "🏸",
    content: "[to be filled]",
  },
  {
    id: "chance-1",
    position: 4,
    label: "CHANCE",
    category: "chance",
    emoji: "🎴",
    content: "Roll for adventure.",
  },
  {
    id: "shenzhen-stage",
    position: 5,
    label: "Shenzhen",
    sublabel: "First Stage",
    category: "china-shenzhen",
    emoji: "🎭",
    content: "[to be filled]",
  },
  {
    id: "community-1",
    position: 6,
    label: "Community",
    sublabel: "Chest",
    category: "community-chest",
    emoji: "💌",
    content: "Community is everything. It's the people who show up.",
  },
  {
    id: "shenzhen-growing",
    position: 7,
    label: "Shenzhen",
    sublabel: "Growing Up",
    category: "china-shenzhen",
    emoji: "🌱",
    content: "[to be filled]",
  },
  {
    id: "shenzhen-debates",
    position: 8,
    label: "Shenzhen",
    sublabel: "First Debates",
    category: "china-shenzhen",
    emoji: "🎙️",
    content: "[to be filled]",
  },
  {
    id: "shenzhen-boarding",
    position: 9,
    label: "Boarding",
    sublabel: "School",
    category: "china-shenzhen",
    emoji: "🏫",
    content: "[to be filled]",
  },

  // ── BOTTOM-LEFT CORNER: Beijing ──
  {
    id: "beijing-corner",
    position: 10,
    label: "Beijing",
    sublabel: "Chapter II",
    category: "corner",
    emoji: "🏯",
    years: "2016–2018",
    content: "[to be filled]",
  },

  // ── LEFT COLUMN: bottom → top (positions 11–19) ── Beijing ──
  {
    id: "beijing-debates",
    position: 11,
    label: "Beijing",
    sublabel: "Debates",
    category: "china-beijing",
    emoji: "🗣️",
    content: "[to be filled]",
  },
  {
    id: "beijing-policy",
    position: 12,
    label: "Beijing",
    sublabel: "Policy Work",
    category: "china-beijing",
    emoji: "📜",
    content: "[to be filled]",
  },
  {
    id: "beijing-community",
    position: 13,
    label: "Beijing",
    sublabel: "Community",
    category: "china-beijing",
    emoji: "🤝",
    content: "[to be filled]",
  },
  {
    id: "chance-2",
    position: 14,
    label: "CHANCE",
    category: "chance",
    emoji: "🎴",
    content: "The universe expands in all dimensions simultaneously.",
  },
  {
    id: "beijing-nights",
    position: 15,
    label: "Beijing",
    sublabel: "Late Nights",
    category: "china-beijing",
    emoji: "🌙",
    content: "[to be filled]",
  },
  {
    id: "community-2",
    position: 16,
    label: "Community",
    sublabel: "Chest",
    category: "community-chest",
    emoji: "💌",
    content: "Genuine connections > a thousand acquaintances.",
  },
  {
    id: "beijing-college-apps",
    position: 17,
    label: "Beijing",
    sublabel: "College Apps",
    category: "china-beijing",
    emoji: "✏️",
    content: "[to be filled]",
  },
  {
    id: "the-flight",
    position: 18,
    label: "The Flight",
    sublabel: "West",
    category: "transition",
    emoji: "✈️",
    content: "[to be filled]",
  },
  {
    id: "culture-shock",
    position: 19,
    label: "Culture",
    sublabel: "Shock",
    category: "transition",
    emoji: "🌎",
    content: "[to be filled]",
  },

  // ── TOP-LEFT CORNER: Move to US ──
  {
    id: "move-to-us",
    position: 20,
    label: "Move to US",
    sublabel: "2019",
    category: "corner",
    emoji: "🗽",
    years: "2019",
    content: "[to be filled]",
  },

  // ── TOP ROW: left → right (positions 21–29) ── US Chapter ──
  {
    id: "claremont-year1",
    position: 21,
    label: "Claremont",
    sublabel: "Year One",
    category: "us-claremont",
    emoji: "🌅",
    years: "2019–2020",
    content: "[to be filled]",
  },
  {
    id: "claremont-economics",
    position: 22,
    label: "Claremont",
    sublabel: "Economics",
    category: "us-claremont",
    emoji: "📊",
    content: "[to be filled]",
  },
  {
    id: "sparkathon",
    position: 23,
    label: "Sparkathon",
    sublabel: "250 people",
    category: "us-claremont",
    emoji: "⚡",
    years: "2022",
    content: "[to be filled]",
  },
  {
    id: "intl-connect",
    position: 24,
    label: "Int'l Connect",
    sublabel: "60 Mentors",
    category: "us-claremont",
    emoji: "🌐",
    content: "[to be filled]",
  },
  {
    id: "chance-3",
    position: 25,
    label: "CHANCE",
    category: "chance",
    emoji: "🎴",
    content: "Make one genuine connection. That's how communities start.",
  },
  {
    id: "ny-landesa",
    position: 26,
    label: "New York",
    sublabel: "Landesa",
    category: "us-ny",
    emoji: "🏛️",
    content: "[to be filled]",
  },
  {
    id: "ny-brattle",
    position: 27,
    label: "New York",
    sublabel: "Brattle Group",
    category: "us-ny",
    emoji: "🏙️",
    content: "[to be filled]",
  },
  {
    id: "community-3",
    position: 28,
    label: "Community",
    sublabel: "Chest",
    category: "community-chest",
    emoji: "💌",
    content: "Execution is a form of respect — for the idea and the people counting on you.",
  },
  {
    id: "dc",
    position: 29,
    label: "Washington",
    sublabel: "D.C.",
    category: "us-ny",
    emoji: "🏛️",
    content: "[to be filled]",
  },

  // ── TOP-RIGHT CORNER: The Builder ──
  {
    id: "builder-corner",
    position: 30,
    label: "Builder's",
    sublabel: "Corner",
    category: "corner",
    emoji: "🔨",
    content: "[to be filled]",
  },

  // ── RIGHT COLUMN: top → bottom (positions 31–39) ── West + Beyond ──
  {
    id: "sf-tilda",
    position: 31,
    label: "San Francisco",
    sublabel: "Tilda Research",
    category: "us-sf",
    emoji: "🌁",
    content: "[to be filled]",
  },
  {
    id: "sf-west-coast",
    position: 32,
    label: "San Francisco",
    sublabel: "West Coast",
    category: "us-sf",
    emoji: "🌉",
    content: "[to be filled]",
  },
  {
    id: "chi-cobalt",
    position: 33,
    label: "Chicago",
    sublabel: "Cobalt Fashion",
    category: "us-chi",
    emoji: "💨",
    content: "[to be filled]",
  },
  {
    id: "chi-energy",
    position: 34,
    label: "Chicago",
    sublabel: "City Energy",
    category: "us-chi",
    emoji: "🏙️",
    content: "[to be filled]",
  },
  {
    id: "chance-4",
    position: 35,
    label: "CHANCE",
    category: "chance",
    emoji: "🎴",
    content: "Balance isn't stillness. It's knowing when to run and when to rest.",
  },
  {
    id: "backpacking",
    position: 36,
    label: "30+ Countries",
    sublabel: "Backpacking",
    category: "travel",
    emoji: "🎒",
    content: "[to be filled]",
  },
  {
    id: "writing",
    position: 37,
    label: "The Writing",
    sublabel: "Begins",
    category: "travel",
    emoji: "✍️",
    content: "[to be filled]",
  },
  {
    id: "community-4",
    position: 38,
    label: "Community",
    sublabel: "Chest",
    category: "community-chest",
    emoji: "💌",
    content: "A balanced life isn't a compromise. It's the whole point.",
  },
  {
    id: "whats-next",
    position: 39,
    label: "What's Next",
    sublabel: "...",
    category: "transition",
    emoji: "🔮",
    content: "[to be filled]",
  },
];
