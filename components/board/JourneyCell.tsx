"use client";

import { useState } from "react";
import Image from "next/image";
import { type JourneyCell, GROUP_GRADIENTS, cellGridPos } from "@/data/board";

interface Props {
  cell: JourneyCell;
}

// Which direction the popup opens based on grid row
function popupDir(row: number): "up" | "down" {
  return row === 0 ? "down" : "up";
}

export default function JourneyCellComponent({ cell }: Props) {
  const [active, setActive] = useState(false);
  const [c1, c2] = GROUP_GRADIENTS[cell.group];
  const { row } = cellGridPos(cell.position);
  const dir = popupDir(row);

  const isStart = cell.position === 1;
  const isEnd = cell.position === 12;

  return (
    <div
      className="journey-cell"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((v) => !v)}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 rounded-[18px]"
        style={{ background: `linear-gradient(160deg, ${c1} 0%, ${c2} 100%)` }}
      />

      {/* Sheen stripe */}
      <div
        className="absolute inset-x-0 top-0 h-2 rounded-t-[18px] opacity-30"
        style={{ background: "linear-gradient(180deg, white, transparent)" }}
      />

      {/* Position number */}
      <span className="absolute top-2.5 left-3 text-[11px] font-semibold text-white/60 z-10">
        {cell.position}
      </span>

      {/* START / END badge */}
      {(isStart || isEnd) && (
        <span
          className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded text-[9px] font-bold z-10"
          style={{
            background: "rgba(255,255,255,0.25)",
            color: "white",
          }}
        >
          {isStart ? "START" : "END"}
        </span>
      )}

      {/* Icon: SVG file or emoji */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-2 px-3 pt-3 pb-3">
        {cell.svgPath ? (
          <Image
            src={cell.svgPath}
            alt={cell.label}
            width={52}
            height={52}
            className="drop-shadow"
          />
        ) : (
          <span
            className="select-none leading-none"
            style={{ fontSize: "clamp(24px, 4vw, 40px)" }}
          >
            {cell.emoji}
          </span>
        )}

        {/* Label */}
        <span
          className="font-bold text-white text-center leading-tight drop-shadow-sm"
          style={{ fontSize: "clamp(10px, 1.4vw, 14px)" }}
        >
          {cell.label}
        </span>

        {/* Years */}
        {cell.years && (
          <span
            className="text-white/70 text-center leading-tight"
            style={{ fontSize: "clamp(8px, 1vw, 11px)" }}
          >
            {cell.years}
          </span>
        )}
      </div>

      {/* Hover popup */}
      {active && (
        <div
          className={`journey-popup ${dir === "up" ? "popup-up" : "popup-down"}`}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-base">{cell.emoji}</span>
            <span className="font-semibold text-[12px] text-foreground leading-tight">
              {cell.label}
            </span>
          </div>
          {cell.years && (
            <p className="text-[10px] text-accent mb-1.5 font-medium">
              {cell.years}
            </p>
          )}
          <p className="text-[11px] text-muted leading-relaxed">
            {cell.content}
          </p>
        </div>
      )}
    </div>
  );
}
