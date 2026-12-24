"use client";

import { type KeyboardEvent, type PointerEvent, type ReactNode, useState } from "react";
import type { Bar } from "@/data/benchmark";
import { cn } from "@/lib/utils";

/** One colour means modelgear in every chart. Grey is what it is compared with. */
const OURS = "var(--mark)";
const OTHER = "var(--plain)";

type Table = { head: string[]; rows: (string | number)[][] };

export function Figure({
  title,
  about,
  table,
  className,
  children,
}: {
  title: string;
  about: string;
  table?: Table;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={cn("flex min-w-0 flex-col rounded-[2rem] bg-sheet p-6 sm:p-9", className)}>
      <figcaption>
        <h3 className="text-2xl leading-tight font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 max-w-xl text-muted-foreground">{about}</p>
      </figcaption>
      <div className="mt-8 mb-6">{children}</div>
      {table && (
        <details className="mt-auto">
          <summary className="w-fit cursor-pointer py-1 font-medium underline-offset-4 hover:underline">
            Show the numbers
          </summary>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr>
                  {table.head.map((name) => (
                    <th key={name} scope="col" className="border-b py-2 pr-4 font-semibold">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map(([name, ...cells]) => (
                  <tr key={name}>
                    <th scope="row" className="border-b py-2 pr-4 font-normal">
                      {name}
                    </th>
                    {cells.map((cell, i) => (
                      <td key={table.head[i + 1]} className="border-b py-2 pr-4">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </figure>
  );
}

function Tip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute z-20 w-max max-w-64 rounded-xl bg-foreground px-3 py-2 text-sm leading-snug text-background",
        className,
      )}
    >
      {children}
    </span>
  );
}

const HOVER = "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100";

/** Bars from zero, with the value at the tip. A bar of `max` fills the row beside its value. */
export function Bars({ rows, unit, max }: { rows: Bar[]; unit: "$" | "%"; max: number }) {
  const show = (value: number) => (unit === "$" ? "$" + value.toFixed(2) : value + "%");
  return (
    <ul className="grid gap-4">
      {rows.map(({ label, value, ours, note }) => (
        <li
          key={label}
          tabIndex={0}
          className="group relative rounded-lg"
          aria-label={`${label}: ${show(value)}. ${note}`}
        >
          <span className={cn("block", ours && "font-semibold")}>{label}</span>
          <span className="mt-1 flex items-center gap-2.5">
            <span
              className="h-5 shrink-0 rounded-r-[4px] transition-[filter] group-hover:brightness-110"
              style={{ width: `calc((100% - 4.5rem) * ${value / max})`, background: ours ? OURS : OTHER }}
            />
            <span className={cn(ours && "font-semibold")}>{show(value)}</span>
          </span>
          <Tip className={cn("bottom-7 left-4", HOVER)}>{note}</Tip>
        </li>
      ))}
    </ul>
  );
}

function Legend({ items, line }: { items: [string, string][]; line?: boolean }) {
  return (
    <ul className="mb-5 flex flex-wrap gap-x-6 gap-y-1">
      {items.map(([label, color]) => (
        <li key={label} className="flex items-center gap-2">
          <span
            className={line ? "h-0.5 w-5 rounded-full" : "size-3 rounded-[3px]"}
            style={{ background: color }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}

/** How many of `total` got through, without modelgear and with it. */
export function Pairs({
  rows,
  total,
}: {
  rows: { label: string; direct: number; modelgear: number }[];
  total: number;
}) {
  return (
    <>
      <Legend
        items={[
          ["Without modelgear", OTHER],
          ["With modelgear", OURS],
        ]}
      />
      <ul className="grid gap-x-12 gap-y-5 md:grid-cols-2">
        {rows.map(({ label, direct, modelgear }) => (
          <li
            key={label}
            tabIndex={0}
            className="group relative rounded-lg"
            aria-label={`${label}: ${direct} of ${total} answered without modelgear, ${modelgear} with it`}
          >
            {label}
            <span className="mt-1 grid gap-0.5">
              {[
                [direct, OTHER],
                [modelgear, OURS],
              ].map(([value, color]) => (
                <span key={color} className="flex items-center gap-2.5">
                  <span
                    className="h-3 min-w-0.5 shrink-0 rounded-r-[4px] transition-[filter] group-hover:brightness-110"
                    style={{ width: `calc((100% - 3rem) * ${Number(value) / total})`, background: String(color) }}
                  />
                  <span className="text-sm leading-none">{value}</span>
                </span>
              ))}
            </span>
            <Tip className={cn("bottom-10 left-4", HOVER)}>
              {modelgear > direct
                ? `${modelgear - direct} more requests answered`
                : "No difference"}
            </Tip>
          </li>
        ))}
      </ul>
    </>
  );
}

const SHADES = ["var(--foreground)", "var(--plain)", "var(--plain-2)", "var(--plain-3)"];

/** One whole, split into its parts. The first part is the one the text is about. */
export function Split({ parts }: { parts: { label: string; value: number }[] }) {
  const [at, setAt] = useState<number | null>(null);
  const total = parts.reduce((sum, { value }) => sum + value, 0);
  return (
    <div onPointerLeave={() => setAt(null)}>
      <div aria-hidden="true" className="flex h-20 gap-0.5">
        {parts.map(({ label, value }, i) => (
          <span
            key={label}
            onPointerEnter={() => setAt(i)}
            className="transition-opacity first:rounded-l-md last:rounded-r-md"
            style={{ flex: value, background: SHADES[i], opacity: at === null || at === i ? 1 : 0.45 }}
          />
        ))}
      </div>
      <ul className="mt-6 grid text-lg">
        {parts.map(({ label, value }, i) => (
          <li
            key={label}
            onPointerEnter={() => setAt(i)}
            className={cn("flex items-baseline gap-2.5 border-b py-3 last:border-0", i === 0 && "font-semibold")}
          >
            <span className="size-3 shrink-0 rounded-[3px]" style={{ background: SHADES[i] }} />
            {label}
            <span className="ml-auto text-right">
              ${value.toFixed(2)}
              <span className="ml-2 inline-block w-9 font-normal text-muted-foreground">
                {Math.round((value / total) * 100)}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Series = { name: string; values: number[]; ours?: boolean };

export function Lines({
  label,
  at,
  names,
  marks,
  axis,
  series,
  ticks,
  unit,
}: {
  label: string;
  /** Where each point stands across the chart, from 0 to 1. */
  at: number[];
  names: string[];
  /** What the axis says under each point. Empty where there is no room. */
  marks: string[];
  axis: string;
  series: Series[];
  ticks: number[];
  unit: string;
}) {
  const [on, setOn] = useState<number | null>(null);
  const top = ticks[ticks.length - 1];
  const y = (value: number) => 100 - (value / top) * 100;
  const color = ({ ours }: Series) => (ours ? OURS : OTHER);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    setOn(at.reduce((best, p, i) => (Math.abs(p - x) < Math.abs(at[best] - x) ? i : best), 0));
  };
  const step = (event: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    setOn((now) => Math.min(at.length - 1, Math.max(0, (now ?? -1) + by)));
  };

  return (
    <div>
      {series.length > 1 && <Legend line items={series.map((one) => [one.name, color(one)])} />}
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 pr-4 text-sm text-muted-foreground">
        <div aria-hidden="true" className="relative h-64 w-12">
          {ticks.map((tick) => (
            <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${y(tick)}%` }}>
              {tick}
              {unit}
            </span>
          ))}
        </div>
        <div
          tabIndex={0}
          role="group"
          aria-label={`${label}. Use the left and right arrow keys to read each point.`}
          onPointerMove={follow}
          onPointerDown={follow}
          onPointerLeave={() => setOn(null)}
          onFocus={() => setOn((now) => now ?? 0)}
          onBlur={() => setOn(null)}
          onKeyDown={step}
          className="relative h-64 touch-pan-y"
        >
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute inset-x-0 border-t border-line"
              style={{ top: `${y(tick)}%` }}
            />
          ))}
          {on !== null && (
            <span
              className="absolute inset-y-0 w-px bg-muted-foreground"
              style={{ left: `${at[on] * 100}%` }}
            />
          )}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
          >
            {series.map((one) => (
              <polyline
                key={one.name}
                points={one.values.map((value, i) => `${at[i] * 100},${y(value)}`).join(" ")}
                fill="none"
                stroke={color(one)}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {series.map((one) =>
            one.values.map((value, i) => (
              <span
                key={`${one.name} ${at[i]}`}
                className={cn(
                  "absolute -mt-1.5 -ml-1.5 size-3 rounded-full border-2 border-sheet transition-transform",
                  on === i && "scale-140",
                )}
                style={{ left: `${at[i] * 100}%`, top: `${y(value)}%`, background: color(one) }}
              />
            )),
          )}
          <div aria-live="polite">
            {on !== null && (
              <div
                className={cn(
                  "pointer-events-none absolute top-0 z-20 w-max rounded-xl bg-foreground px-3 py-2 text-background",
                  at[on] > 0.5 ? "-translate-x-[calc(100%+0.75rem)]" : "translate-x-3",
                )}
                style={{ left: `${at[on] * 100}%` }}
              >
                {names[on]}
                {series.map((one) => (
                  <span key={one.name} className="flex items-center gap-2">
                    <span className="h-0.5 w-3" style={{ background: color(one) }} />
                    <strong>
                      {one.values[on]}
                      {unit}
                    </strong>
                    {one.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <span />
        <div aria-hidden="true" className="relative mt-3 h-5">
          {marks.map((mark, i) => (
            <span
              key={names[i]}
              className="absolute -translate-x-1/2 whitespace-nowrap"
              style={{ left: `${at[i] * 100}%` }}
            >
              {mark}
            </span>
          ))}
        </div>
        <span />
        <p className="mt-1.5">{axis}</p>
      </div>
    </div>
  );
}

/** Blue saves, orange costs more, and the stronger the tint the bigger the difference. */
export function Grid({
  calls,
  rows,
}: {
  calls: number[];
  rows: { tokens: string; saved: number[] }[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed border-separate border-spacing-0.5 text-center max-sm:text-[13px]">
        <caption className="sr-only">
          Percent saved by moving one task to the small model, by chat size and number of calls
        </caption>
        <thead>
          <tr className="text-muted-foreground">
            <th scope="col" className="w-1/5 pb-2 text-left font-normal">
              Chat so far
            </th>
            {calls.map((n) => (
              <th key={n} scope="col" className="pb-2 font-normal">
                {n} {n === 1 ? "call" : "calls"}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ tokens, saved }) => (
            <tr key={tokens}>
              <th scope="row" className="text-left font-normal">
                {tokens}
                <span className="max-sm:sr-only"> tokens</span>
              </th>
              {saved.map((value, i) => (
                <td
                  key={calls[i]}
                  className="h-13 rounded-[4px] font-medium sm:text-lg"
                  style={{
                    background: `color-mix(in oklab, var(${value < 0 ? "--worse" : "--better"}) ${Math.min(70, Math.abs(value) * 0.75 + 6)}%, var(--muted))`,
                  }}
                >
                  {value > 0 ? "−" : "+"}
                  {Math.abs(value)}%
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
