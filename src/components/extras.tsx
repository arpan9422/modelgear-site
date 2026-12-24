import Image from "next/image";
import type { ReactNode } from "react";
import derailleur from "@/assets/photos/derailleur.jpg";
import { Logo } from "@/components/marks";

const EXTRAS: { title: string; text: ReactNode }[] = [
  {
    title: "Skips a free model that has run out",
    text: "It counts what is left of each daily and per-minute limit, and goes straight to the next model instead of waiting for a refusal.",
  },
  {
    title: "Learns when you correct it",
    text: (
      <>
        Type <Code>/heavy</Code> or <Code>/light</Code> in Claude Code. From then on, tasks that mean
        nearly the same go there too.
      </>
    ),
  },
  {
    title: "Gets screenshots to a model that can see",
    text: "Many open models read text only. A request with an image goes to one that can see it, or a small model describes the image first.",
  },
  {
    title: "Keeps each conversation on one model",
    text: "Providers read a repeated conversation faster, and often charge less for it, when it stays in one place. modelgear switches only when that pays.",
  },
  {
    title: "Hands whole tasks to other tools you pay for",
    text: (
      <>
        <span className="mb-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-foreground">
          {[
            ["antigravity", "Antigravity"],
            ["codex", "Codex"],
            ["copilot", "Copilot"],
          ].map(([name, label]) => (
            <span key={name} className="flex items-center gap-2">
              <Logo name={name} />
              {label}
            </span>
          ))}
        </span>
        They run through their own official programs, on your own plan. They can only read your
        project unless you allow more.
      </>
    ),
  },
  {
    title: "Remembers what your project needs",
    text: "Agents save short notes, such as why something was decided or how the tests run. The next agent reads them first, and you can edit or delete any of them.",
  },
];

export function Extras() {
  return (
    <section aria-labelledby="extras" className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <div className="lg:sticky lg:top-24">
          <div className="relative h-80 overflow-hidden rounded-[2rem] sm:h-[28rem] lg:h-[calc(100svh-8rem)]">
            <Image
              src={derailleur}
              alt="A bicycle’s rear gears and the arm that moves the chain between them"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[45%_50%]"
            />
          </div>
        </div>
      </div>
      <div className="px-2 sm:px-6 lg:py-8 lg:pr-10 lg:pl-0">
        <h2
          id="extras"
          className="text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.98] font-bold tracking-[-0.04em]"
        >
          What else it does while you work
        </h2>
        <dl className="mt-12 grid gap-11 md:mt-16">
          {EXTRAS.map(({ title, text }) => (
            <div key={title}>
              <dt className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">{title}</dt>
              <dd className="mt-2 max-w-xl text-lg leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">{children}</code>;
}
