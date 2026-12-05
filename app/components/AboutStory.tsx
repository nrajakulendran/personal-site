"use client";

import { useEffect, useState } from "react";

type Part = { lead?: string; text: string };

// One part shows at a time. The dots and the round arrow change parts in place.
const PARTS: Part[] = [
  {
    lead: "In ’92, I left a country at war and found a home in Toronto.",
    text: "I’m Tamil and I’m Canadian, and it took a while to feel connected to both.",
  },
  {
    text: "I was a curious kid, fascinated by the world around me. Photography gave me a way to hold a moment still and compose it until it felt right, and it became the first way I learned to say what I was thinking.",
  },
  {
    text: "Science pulled me into research, and for a while I was sure I’d become a scientist. Then I worked at a startup and found something I loved more: starting with something small and helping it grow.",
  },
  {
    text: "That led me to MaRS, where I spent six years helping startups with research and, later, investing in them as they grew. I had no formal business training and I could feel the gap, so I went back to school for an MBA at Rotman.",
  },
  {
    text: "From there I joined the innovation team at Green Shield, and that’s where I fell in love with building products. Five years later I came back to MaRS, this time working at a startup, as Head of Growth & Product.",
  },
  {
    text: "These days I’m writing more. There’s a book taking shape, an app I’m building piece by piece, and, one day, a company I can call my own.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function AboutStory() {
  const [current, setCurrent] = useState(0);

  // Next.js keeps visited pages alive in the background, so the story would
  // otherwise remember where you left it. Rewind when the page is left, so
  // every visit starts from the top.
  useEffect(() => {
    return () => setCurrent(0);
  }, []);
  const last = PARTS.length - 1;
  const atEnd = current === last;

  return (
    <div className="flex items-center gap-6 md:gap-7">
      <nav aria-label="Story" className="flex flex-col items-center gap-0.5">
        {PARTS.map((_, k) => (
          <button
            key={k}
            type="button"
            onClick={() => setCurrent(k)}
            aria-label={`Go to part ${k + 1}`}
            aria-current={k === current ? "step" : undefined}
            className="flex h-8 w-11 cursor-pointer items-center justify-center"
          >
            <span
              className={`block w-1.5 rounded-full transition-all duration-400 ${
                k === current ? "h-[22px] bg-accent" : "h-1.5 bg-line"
              }`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCurrent(atEnd ? 0 : current + 1)}
          aria-label={atEnd ? "Back to the start" : "Next part"}
          className="mt-3.5 flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-ink"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-400 ${atEnd ? "rotate-180" : ""}`}
          >
            <path d="M8 3 L8 13 M3.5 8.5 L8 13 L12.5 8.5" />
          </svg>
        </button>
      </nav>

      <div className="story flex max-w-[380px] flex-1 flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          About · {pad(current + 1)} / {pad(PARTS.length)}
        </p>
        {/* All parts share one grid cell, so the box is as tall as the longest part */}
        <div aria-live="polite" className="grid">
          {PARTS.map((part, k) => {
            const on = k === current;
            return (
              <div
                key={k}
                aria-hidden={!on}
                className={`col-start-1 row-start-1 text-[15px] leading-[1.75] text-body transition-all duration-700 ease-out ${
                  on
                    ? "translate-y-0 opacity-100 blur-none"
                    : `pointer-events-none opacity-0 blur-sm ${k < current ? "-translate-y-4" : "translate-y-4"}`
                }`}
              >
                {part.lead && <p className="mb-2.5 text-ink">{part.lead}</p>}
                <p>{part.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
