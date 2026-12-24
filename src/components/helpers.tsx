"use client";

import { useState } from "react";
import { Logo } from "@/components/marks";
import { helpers, type Level, levels } from "@/data/helpers";
import { cn } from "@/lib/utils";

export function Helpers() {
  const [at, setAt] = useState(0);
  const [level, setLevel] = useState<Level>("read");
  const now = helpers[at];
  return (
    <section
      id="helpers"
      className="rounded-[2rem] bg-panel-own p-6 text-white sm:p-10 md:rounded-[2.75rem] md:p-14 [&_:focus-visible]:outline-white"
    >
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
        <h2 className="text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
          Put your other plans to work
        </h2>
        <p className="max-w-lg text-lg leading-relaxed md:text-xl">
          Already paying for Antigravity, ChatGPT or Copilot? Claude Code can hand one of them a whole
          task. It runs on that plan, and the answer comes back into your chat.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:mt-20 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <ul className="grid content-start gap-1 lg:gap-3">
          {helpers.map(({ name, label }, i) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={i === at}
                onClick={() => setAt(i)}
                className={cn(
                  "flex cursor-pointer items-center gap-4 rounded-xl py-1 text-left text-[clamp(2.25rem,5vw,4.5rem)] leading-tight font-bold tracking-[-0.045em] transition-colors md:gap-6",
                  i === at ? "text-white" : "text-white/65 hover:text-white",
                )}
              >
                <Logo name={name} className="size-[0.8em]" />
                <span
                  className={cn(
                    "underline decoration-[0.07em] underline-offset-[0.14em]",
                    i === at ? "decoration-white" : "decoration-transparent",
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-8 rounded-3xl bg-[#1b2430] p-6 sm:p-9">
          <div>
            <p className="text-white/75">In Claude Code, type</p>
            <p className="mt-2 font-mono text-xl leading-snug sm:text-2xl">
              <strong className="text-[#b5d67c]">/{now.name}</strong> {now.task}
            </p>
          </div>
          <div>
            <p id="helpers-may" className="text-white/75">
              You decide what it may do
            </p>
            <div
              role="group"
              aria-labelledby="helpers-may"
              className="mt-3 flex gap-1 rounded-2xl bg-white/10 p-1"
            >
              {levels.map(({ name, label }) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === level}
                  onClick={() => setLevel(name)}
                  className={cn(
                    "min-h-12 flex-auto cursor-pointer rounded-xl px-1 text-sm leading-tight font-semibold transition-colors sm:flex-1 sm:px-2 sm:text-base",
                    name === level ? "bg-white text-[#1b2430]" : "hover:bg-white/15",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-5 min-h-24 text-xl leading-snug font-medium sm:min-h-20 sm:text-2xl">
              {now.may[level]}
            </p>
          </div>
          <p className="mt-auto leading-relaxed text-white/85">
            Uses {now.plan}. Afterwards you see {now.shows}.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 text-lg leading-relaxed md:mt-16 md:grid-cols-3 md:gap-12">
        <p>
          <strong>Your sign-in stays with them.</strong> modelgear starts each company’s official
          program, and never reads or stores your login.
        </p>
        <p>
          <strong>Read only until you say so.</strong> You allow more for each tool on the Providers
          page, and can take it back there.
        </p>
        <p>
          <strong>Still new.</strong> Each has worked for real on Windows, but Copilot has only been
          tried read only.
        </p>
      </div>
    </section>
  );
}
