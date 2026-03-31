"use client";

import { boardSquares } from "@/data/board";
import BoardSquare from "./BoardSquare";
import BoardCenter from "./BoardCenter";

export default function MonopolyBoard() {
  return (
    <div className="overflow-auto pb-4">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(11, 1fr)",
          gridTemplateRows: "repeat(11, 1fr)",
          // Responsive: fills up to 612px. Allows horizontal scroll on very small screens.
          width: "min(90vw, 612px)",
          height: "min(90vw, 612px)",
          minWidth: 280,
          minHeight: 280,
        }}
        className="border-4 border-[#1a3a1a] rounded-sm bg-[#c8e6c9] mx-auto"
      >
        {boardSquares.map((square) => (
          <BoardSquare key={square.id} square={square} />
        ))}
        <BoardCenter />
      </div>
    </div>
  );
}
