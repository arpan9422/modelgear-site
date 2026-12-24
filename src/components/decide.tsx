"use client";

import { createRef, useRef, useState } from "react";
import { GearMark, Logo } from "@/components/marks";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { decisions, type Group, groups } from "@/data/decisions";
import { cn } from "@/lib/utils";

const INK: Record<Group, string> = { light: "var(--light)", heavy: "var(--heavy)", maths: "var(--own)" };
const TEXT: Record<Group, string> = { light: "text-light", heavy: "text-heavy", maths: "text-own" };
const FILL: Record<Group, string> = {
  light: "bg-[#1f6da3]",
  heavy: "bg-[#7a2e4d]",
  maths: "bg-[#4c6a1f]",
};

export function Decide() {
  const [at, setAt] = useState(0);
  const [rows] = useState(() => decisions.map(() => createRef<HTMLSpanElement>()));
  const [ends] = useState(() => groups.map(() => createRef<HTMLSpanElement>()));
  const board = useRef<HTMLDivElement>(null);
  const gear = useRef<HTMLDivElement>(null);
  const now = decisions[at];

  return (
    <section id="decide" className="px-2 sm:px-6 md:px-10">
      <h2 className="max-w-4xl text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
        Pick a task and see where it goes
      </h2>

      <div
        ref={board}
        className="relative mt-10 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,1.3fr)_minmax(4rem,0.5fr)_minmax(0,1fr)] md:gap-0"
      >
        <ul className="relative z-10 grid content-center gap-2">
          {decisions.map(({ prompt, group, why }, i) => (
            <li key={prompt} className="relative">
              <button
                type="button"
                aria-pressed={i === at}
                onClick={() => setAt(i)}
                className={cn(
                  "w-full cursor-pointer rounded-2xl px-5 py-4 text-left text-lg leading-snug transition-colors md:pr-8",
                  i === at ? "bg-sheet" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {prompt}
                {i === at && (
                  <span className={cn("mt-1 block font-semibold", TEXT[group])}>
                    {groups.find((g) => g.name === group)?.label}: {why.charAt(0).toLowerCase()}
                    {why.slice(1)}
                  </span>
                )}
              </button>
              <span ref={rows[i]} className="absolute top-1/2 right-0 size-px" />
            </li>
          ))}
        </ul>

        <div className="hidden place-items-center md:grid">
          <div
            ref={gear}
            className="relative z-10 grid size-24 place-items-center rounded-full bg-sheet lg:size-28"
          >
            <GearMark className="size-12 lg:size-14" />
          </div>
        </div>

        <div className="relative z-10 grid content-center gap-3 md:gap-6">
          {groups.map(({ name, label, models }, i) => (
            <div
              key={name}
              className={cn(
                "relative rounded-3xl px-6 py-5 transition-colors duration-300 md:py-7",
                now.group === name ? cn(FILL[name], "text-white") : "bg-muted text-muted-foreground",
              )}
            >
              <span ref={ends[i]} className="absolute top-1/2 left-0 size-px" />
              <h3 className="text-3xl font-bold tracking-tight">{label}</h3>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {models.map(({ provider, model }) => (
                  <li key={model} className="flex items-center gap-2">
                    <Logo name={provider} className="size-4.5" />
                    {model}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="hidden md:block">
          {groups.map(({ name }, i) => (
            <AnimatedBeam
              key={name}
              containerRef={board}
              fromRef={gear}
              toRef={ends[i]}
              pathColor="var(--foreground)"
              pathOpacity={0.18}
              pathWidth={3}
              gradientStartColor="transparent"
              gradientStopColor="transparent"
            />
          ))}
          {/* A new key for each pick, so its light starts again from the task. */}
          <AnimatedBeam
            key={`task-${at}`}
            containerRef={board}
            fromRef={rows[at]}
            toRef={gear}
            pathColor={INK[now.group]}
            pathOpacity={0.35}
            pathWidth={5}
            duration={2.4}
            gradientStartColor={INK[now.group]}
            gradientStopColor={INK[now.group]}
          />
          <AnimatedBeam
            key={`group-${at}`}
            containerRef={board}
            fromRef={gear}
            toRef={ends[groups.findIndex((g) => g.name === now.group)]}
            pathColor={INK[now.group]}
            pathOpacity={0.35}
            pathWidth={5}
            duration={2.4}
            gradientStartColor={INK[now.group]}
            gradientStopColor={INK[now.group]}
          />
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-muted-foreground md:mt-12">
        These are modelgear’s real answers and reasons, recorded on 23 December 2026. Maths is a
        group made for this page from four example messages. You can make your own the same way.
      </p>
    </section>
  );
}
