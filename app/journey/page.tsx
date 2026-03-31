import type { Metadata } from "next";
import MonopolyBoard from "@/components/board/MonopolyBoard";

export const metadata: Metadata = {
  title: "Journey — Cindy Zhang",
  description: "An interactive map of the places and experiences that shaped me.",
};

export default function JourneyPage() {
  return (
    <main className="flex flex-col items-center px-4 py-10 sm:py-16">
      <div className="text-center mb-8 max-w-lg">
        <h1 className="font-serif text-3xl sm:text-4xl text-foreground mb-3">
          The Journey
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Life as a Monopoly board — every stop a place that shaped me.
          <br />
          Hover over a square to explore.
        </p>
      </div>

      <MonopolyBoard />

      <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-muted max-w-lg">
        {[
          { color: "#C0392B", label: "Shenzhen" },
          { color: "#E74C3C", label: "Beijing" },
          { color: "#C8A951", label: "Claremont" },
          { color: "#2C3E50", label: "New York" },
          { color: "#16A085", label: "San Francisco" },
          { color: "#BF360C", label: "Chicago" },
          { color: "#8E44AD", label: "Travel" },
          { color: "#F39C12", label: "Chance" },
          { color: "#27AE60", label: "Community Chest" },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1.5">
            <span
              className="inline-block w-3 h-3 rounded-sm flex-shrink-0"
              style={{ backgroundColor: color }}
            />
            {label}
          </span>
        ))}
      </div>
    </main>
  );
}
