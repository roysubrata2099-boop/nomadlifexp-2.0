"use client";

import React, { useState } from "react";
import catalog from "../../data/blog/catalog.json";

export interface PillarStarter {
  id: string;
  name: string;
  count: number;
  focus: string;
  starterSlug: string;
  starterTitle: string;
}

const PILLAR_STARTERS: Record<string, { focus: string; starterSlug: string; starterTitle: string }> = {
  discipline: {
    focus: "Attention control, daily habit execution, and breaking avoidance loops.",
    starterSlug: "self-discipline-guide-reclaim-your-attention",
    starterTitle: "Self-Discipline Guide: Reclaim Your Attention, Rebuild Your Life"
  },
  mindset: {
    focus: "Cognitive clarity, emotional regulation, and reducing mental noise.",
    starterSlug: "mental-clarity",
    starterTitle: "Mental Clarity"
  },
  fitness: {
    focus: "Sustainable training routines and long-term physical consistency.",
    starterSlug: "fitness-consistency",
    starterTitle: "Fitness Consistency"
  },
  yoga: {
    focus: "Mobility, breath regulation, and nervous system recovery.",
    starterSlug: "foundations-of-daily-breathwork-and-mobility",
    starterTitle: "Foundations of Daily Breathwork and Mobility"
  }
};

export const StartingPointGuide: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("discipline");

  const pillars: PillarStarter[] = catalog.pillars.map((p) => {
    const meta = PILLAR_STARTERS[p.id] ?? {
      focus: "Foundational guidance within the Human Evolution Framework.",
      starterSlug: p.id,
      starterTitle: p.name
    };
    return { ...p, ...meta };
  });

  const selected = pillars.find((p) => p.id === activeId) ?? pillars[0];

  return (
    <section className="nlxp-starting-point" aria-labelledby="starting-point-guide-heading">
      <h2 id="starting-point-guide-heading">Discover Your Starting Point</h2>
      <p>
        Choose one of the four foundations of your Personal Operating System to see
        where to begin.
      </p>

      <div role="tablist" aria-label="Four human evolution pillars">
        {pillars.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            role="tab"
            aria-selected={pillar.id === selected.id}
            onClick={() => setActiveId(pillar.id)}
          >
            {pillar.name} ({pillar.count})
          </button>
        ))}
      </div>

      <div role="tabpanel" className="nlxp-starter-card">
        <h3>{selected.name}</h3>
        <p>{selected.focus}</p>
        <p>
          <strong>Recommended first read:</strong>{" "}
          <a href={`/blog/${selected.starterSlug}`}>{selected.starterTitle}</a>
        </p>
      </div>
    </section>
  );
};

export default StartingPointGuide;


