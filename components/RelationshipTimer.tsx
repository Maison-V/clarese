"use client";

import { useEffect, useState } from "react";
import { ANNIVERSARY, elapsedSince, type Elapsed } from "@/lib/relationship";

function pad(n: number, len = 2) {
  return String(n).padStart(len, "0");
}

export default function RelationshipTimer() {
  const [elapsed, setElapsed] = useState<Elapsed>(() => elapsedSince(ANNIVERSARY, Date.now()));

  useEffect(() => {
    const id = setInterval(() => setElapsed(elapsedSince(ANNIVERSARY, Date.now())), 1000);
    return () => clearInterval(id);
  }, []);

  const cells = [
    { label: "Years", value: String(elapsed.years) },
    { label: "Days", value: pad(elapsed.days) },
    { label: "Hours", value: pad(elapsed.hours % 24) },
    { label: "Minutes", value: pad(elapsed.minutes % 60) },
    { label: "Seconds", value: pad(elapsed.seconds % 60) },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      {cells.map((c) => (
        <div key={c.label} className="glass rounded-2xl px-3 py-3 text-center sm:px-5 sm:py-4">
          <div className="font-display text-2xl font-semibold text-mist tabular-nums sm:text-4xl">
            {c.value}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/40 sm:text-[11px]">
            {c.label}
          </div>
        </div>
      ))}
    </div>
  );
}