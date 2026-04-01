"use client";

import { useState } from "react";
import { type JourneyCell, GROUP_GRADIENTS, cellGridPos } from "@/data/board";

interface Props {
  cell: JourneyCell;
}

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
        className="absolute inset-x-0 top-0 h-2 rounded-t-[18px] opacity-25"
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
          style={{ background: "rgba(255,255,255,0.28)", color: "white" }}
        >
          {isStart ? "START" : "END"}
        </span>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-2 px-2.5 pt-5 pb-3">
        {cell.svgPath ? (
          /* SVG sticker — white rounded container */
          <div
            className="rounded-xl overflow-hidden flex items-center justify-center"
            style={{
              width: "clamp(48px, 7vw, 76px)",
              height: "clamp(48px, 7vw, 76px)",
              background: "rgba(255,255,255,0.92)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cell.svgPath}
              alt={cell.label}
              style={{
                width: "80%",
                height: "80%",
                objectFit: "contain",
              }}
            />
          </div>
        ) : (
          /* Fallback emoji */
          <span
            className="select-none leading-none"
            style={{ fontSize: "clamp(22px, 3.8vw, 38px)" }}
          >
            {cell.emoji}
          </span>
        )}

        {/* Label */}
        <span
          className="font-bold text-white text-center leading-tight drop-shadow-sm"
          style={{ fontSize: "clamp(9px, 1.3vw, 13px)" }}
        >
          {cell.label}
        </span>

        {/* Years */}
        {cell.years && (
          <span
            className="text-white/70 text-center leading-tight"
            style={{ fontSize: "clamp(7px, 0.9vw, 10px)" }}
          >
            {cell.years}
          </span>
        )}
      </div>

      {/* Hover popup */}
      {active && (
        <div className={`journey-popup ${dir === "up" ? "popup-up" : "popup-down"}`}>
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-base">{cell.emoji}</span>
            <span className="font-semibold text-[12px] text-foreground leading-tight">
              {cell.label}
            </span>
          </div>
          {cell.years && (
            <p className="text-[10px] text-accent mb-1.5 font-medium">{cell.years}</p>
          )}
          <p className="text-[11px] text-muted leading-relaxed">{cell.content}</p>
        </div>
      )}
    </div>
  );
}
