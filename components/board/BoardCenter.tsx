export default function BoardCenter() {
  const values = [
    "Expand in all dimensions",
    "Live with balance",
    "Build genuine community",
  ];

  return (
    <div
      style={{
        gridRow: "2 / 11",
        gridColumn: "2 / 11",
      }}
      className="flex flex-col items-center justify-center bg-[#f5f0e8] text-center p-3"
    >
      <p className="text-[8px] sm:text-[10px] uppercase tracking-widest text-muted mb-1">
        The Journey of
      </p>
      <h2 className="font-serif text-base sm:text-2xl text-foreground mb-3 leading-tight">
        Cindy Zhang
      </h2>
      <div className="w-8 h-px bg-border mb-3" />
      <div className="space-y-1">
        {values.map((v) => (
          <p key={v} className="text-[7px] sm:text-[10px] text-muted leading-tight">
            · {v}
          </p>
        ))}
      </div>
    </div>
  );
}
