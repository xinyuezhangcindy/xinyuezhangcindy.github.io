"use client";

import { useState } from "react";
import {
  BoardSquare as BoardSquareType,
  CATEGORY_COLORS,
  positionToGrid,
  getPopupSide,
} from "@/data/board";

interface Props {
  square: BoardSquareType;
}

export default function BoardSquare({ square }: Props) {
  const [active, setActive] = useState(false);

  const { row, col } = positionToGrid(square.position);
  const popupSide = getPopupSide(square.position);
  const color = CATEGORY_COLORS[square.category];
  const isCorner = square.category === "corner";
  const isSpecial =
    square.category === "chance" ||
    square.category === "community-chest";

  return (
    <div
      style={{ gridRow: row, gridColumn: col }}
      className="board-cell border border-[#c8c2b8] cursor-pointer select-none"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((v) => !v)}
    >
      {/* ── Corner squares ── */}
      {isCorner && (
        <div
          className="w-full h-full flex flex-col items-center justify-center text-white text-center p-[3%]"
          style={{ backgroundColor: color }}
        >
          <span style={{ fontSize: "clamp(10px, 2.2vw, 18px)" }}>
            {square.emoji}
          </span>
          <span
            className="font-bold leading-tight mt-[2%]"
            style={{ fontSize: "clamp(5px, 0.9vw, 7.5px)" }}
          >
            {square.label}
          </span>
          {square.sublabel && (
            <span
              className="opacity-70 leading-tight"
              style={{ fontSize: "clamp(4px, 0.7vw, 6px)" }}
            >
              {square.sublabel}
            </span>
          )}
          {square.years && (
            <span
              className="opacity-50 mt-[1%]"
              style={{ fontSize: "clamp(4px, 0.65vw, 5.5px)" }}
            >
              {square.years}
            </span>
          )}
        </div>
      )}

      {/* ── Chance / Community Chest squares ── */}
      {isSpecial && (
        <div
          className="w-full h-full flex flex-col items-center justify-center text-white text-center p-[3%]"
          style={{ backgroundColor: color }}
        >
          <span style={{ fontSize: "clamp(10px, 2vw, 16px)" }}>
            {square.emoji}
          </span>
          <span
            className="font-semibold leading-tight mt-[2%]"
            style={{ fontSize: "clamp(4.5px, 0.8vw, 6.5px)" }}
          >
            {square.label}
          </span>
          {square.sublabel && (
            <span
              className="opacity-80"
              style={{ fontSize: "clamp(4px, 0.65vw, 5.5px)" }}
            >
              {square.sublabel}
            </span>
          )}
        </div>
      )}

      {/* ── Regular property squares ── */}
      {!isCorner && !isSpecial && (
        <div className="w-full h-full flex flex-col bg-white">
          {/* Color band */}
          <div
            style={{ backgroundColor: color, height: "12%" }}
            className="flex-shrink-0"
          />
          {/* Content */}
          <div className="flex-1 flex flex-col items-center justify-center text-center px-[4%] py-[2%] overflow-hidden">
            {square.emoji && (
              <span style={{ fontSize: "clamp(8px, 1.6vw, 13px)", lineHeight: 1 }}>
                {square.emoji}
              </span>
            )}
            <span
              className="font-semibold leading-tight text-foreground mt-[3%]"
              style={{ fontSize: "clamp(4.5px, 0.8vw, 6.5px)" }}
            >
              {square.label}
            </span>
            {square.sublabel && (
              <span
                className="text-muted leading-tight"
                style={{ fontSize: "clamp(4px, 0.65vw, 5.5px)" }}
              >
                {square.sublabel}
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── Hover popup ── */}
      {active && (
        <div className={`board-popup popup-${popupSide}`}>
          <div className="flex items-center gap-1.5 mb-1.5">
            {square.emoji && <span className="text-base">{square.emoji}</span>}
            <span className="font-semibold text-[12px] text-foreground leading-tight">
              {square.label}
              {square.sublabel ? ` · ${square.sublabel}` : ""}
            </span>
          </div>
          {square.years && (
            <p className="text-[10px] text-accent mb-1">{square.years}</p>
          )}
          <p className="text-[11px] text-muted leading-relaxed">
            {square.content}
          </p>
        </div>
      )}
    </div>
  );
}
