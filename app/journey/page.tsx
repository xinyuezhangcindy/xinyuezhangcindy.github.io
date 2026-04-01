import type { Metadata } from "next";
import MonopolyBoard from "@/components/board/MonopolyBoard";
import { GROUP_GRADIENTS } from "@/data/board";

export const metadata: Metadata = {
  title: "Journey — Cindy Zhang",
  description: "An interactive map of the places and experiences that shaped me.",
};

const LEGEND = [
  { label: "China",      group: "china"  },
  { label: "US",         group: "us"     },
  { label: "Cities",     group: "cities" },
  { label: "World",      group: "world"  },
] as const;

export default function JourneyPage() {
  return (
    <main className="flex flex-col items-center px-4 py-10 sm:py-16">
      {/* Header */}
      <div className="text-center mb-10 max-w-lg">
        <h1 className="font-serif text-3xl sm:text-4xl text-foreground mb-3">
          The Journey
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Every stop a place that shaped me.
          <br />
          Hover over a card to explore.
        </p>
      </div>

      {/* Board */}
      <MonopolyBoard />

      {/* Legend */}
      <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted">
        {LEGEND.map(({ label, group }) => {
          const [c1, c2] = GROUP_GRADIENTS[group];
          return (
            <span key={label} className="flex items-center gap-1.5">
              <span
                className="inline-block w-3 h-3 rounded-sm flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
              />
              {label}
            </span>
          );
        })}
      </div>
    </main>
  );
}
