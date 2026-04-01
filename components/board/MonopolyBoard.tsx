"use client";

import { journeyCells, cellGridPos } from "@/data/board";
import JourneyCellComponent from "./JourneyCell";

export default function MonopolyBoard() {
  // Sort cells into three rows for snake-path rendering
  const rows = [
    journeyCells.filter((c) => cellGridPos(c.position).row === 2), // bottom 1-4
    journeyCells.filter((c) => cellGridPos(c.position).row === 1), // middle 8-5
    journeyCells.filter((c) => cellGridPos(c.position).row === 0), // top 9-12
  ];

  // Sort each row by col index so they render in visual order
  rows.forEach((row) =>
    row.sort((a, b) => cellGridPos(a.position).col - cellGridPos(b.position).col)
  );

  return (
    <div
      className="relative mx-auto px-8 sm:px-10"
      style={{ width: "min(96vw, 800px)" }}
    >
      <div className="flex flex-col gap-3.5">
        {/* ── Row 0 (top): cells 9–12 ───────────────────────── */}
        <Row cells={rows[2]} />

        {/* ── Left-side arrow connector (row 1 → row 0) ─────── */}
        <ArrowConnector side="left" />

        {/* ── Row 1 (middle): cells 8–5 ─────────────────────── */}
        <Row cells={rows[1]} />

        {/* ── Right-side arrow connector (row 2 → row 1) ─────── */}
        <ArrowConnector side="right" />

        {/* ── Row 2 (bottom): cells 1–4 ─────────────────────── */}
        <Row cells={rows[0]} />
      </div>
    </div>
  );
}

function Row({ cells }: { cells: (typeof journeyCells)[number][] }) {
  return (
    <div className="grid grid-cols-4 gap-3.5">
      {cells.map((cell) => (
        <JourneyCellComponent key={cell.id} cell={cell} />
      ))}
    </div>
  );
}

function ArrowConnector({ side }: { side: "left" | "right" }) {
  const isRight = side === "right";

  return (
    <div className="relative h-0">
      {/* Arrow sits outside the board edge, vertically centered on the gap */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center ${
          isRight ? "-right-7 sm:-right-9" : "-left-7 sm:-left-9"
        }`}
      >
        <svg
          width="22"
          height="38"
          viewBox="0 0 22 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          {/* Arrow pointing UP (from current row to next row above) */}
          <line
            x1="11"
            y1="36"
            x2="11"
            y2="8"
            stroke="#CBD5E1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M4 14 L11 2 L18 14"
            stroke="#CBD5E1"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
