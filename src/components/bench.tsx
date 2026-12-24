import Link from "next/link";
import { Bars, Figure } from "@/components/charts";
import { cost } from "@/data/benchmark";

const ALSO = [
  ["200 of 200", "requests answered while the main provider was down, using a backup"],
  ["25 ms", "added to a new task, and about 60 ms in a very long chat"],
  ["59% or 65%", "of test answers right, with modelgear or with the strong model alone. Too few tasks to call it"],
];

export function Bench() {
  return (
    <section id="benchmark" className="px-2 sm:px-6 md:px-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
            A fifth off two weeks of real work
          </h2>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
            Claude forgets a chat after five quiet minutes, then charges to store it all again.
            modelgear keeps it alive while you think. Nearly all of the saving comes from that.
          </p>
          <Link
            href="/benchmark"
            className="mt-8 inline-flex h-13 items-center rounded-full bg-foreground px-7 text-lg font-semibold text-background hover:bg-foreground/85"
          >
            See the whole benchmark
          </Link>
        </div>
        <Figure
          title="The same 66 tasks, priced four ways"
          about="852 model calls from one person’s Claude Code sessions, at API prices. Calculated, not billed."
        >
          <Bars rows={cost} unit="$" max={128.4} />
        </Figure>
      </div>
      <dl className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-12">
        {ALSO.map(([value, text]) => (
          <div key={value}>
            <dt className="text-3xl font-bold tracking-tight">{value}</dt>
            <dd className="mt-1.5 max-w-xs text-lg leading-snug text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
