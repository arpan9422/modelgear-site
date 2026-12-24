import Image from "next/image";
import road from "@/assets/photos/road.jpg";
import switchbacks from "@/assets/photos/switchbacks.jpg";
import { Highlighter } from "@/components/ui/highlighter";

const LIGHT = ["Small edits", "Commit messages", "Questions about code", "Subagents, except planning"];
const HEAVY = ["Design and planning", "Hard bugs", "Large changes", "Anything hard to undo"];

export function Gears() {
  return (
    <section aria-labelledby="gears" className="grid gap-3 sm:gap-5">
      <h2
        id="gears"
        className="max-w-4xl px-2 pb-8 text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em] sm:px-6 md:px-10"
      >
        It starts with two gears
      </h2>
      <div className="grid gap-3 sm:gap-5 lg:grid-cols-[5fr_7fr]">
        <Panel name="Light" list={LIGHT} className="bg-panel-light" />
        <Photo src={road} alt="An empty, level road through green hills" />
      </div>
      <div className="grid gap-3 sm:gap-5 lg:grid-cols-[7fr_5fr]">
        <Photo src={switchbacks} alt="A mountain road climbing in tight bends" className="max-lg:order-2" />
        <Panel name="Heavy" list={HEAVY} className="bg-panel-heavy" />
      </div>
      <div className="mt-10 px-2 sm:px-6 md:mt-16 md:px-10">
        <p className="max-w-4xl text-2xl leading-snug font-medium tracking-tight md:text-[2.1rem]">
          A small model on your computer judges each new task in about 15 milliseconds. When it isn’t
          sure, the task{" "}
          <span className="whitespace-nowrap">
            <Highlighter action="underline" color="var(--pen)" strokeWidth={3} isView>
              goes to heavy
            </Highlighter>
            .
          </span>{" "}
          Your prompts are not sent anywhere for this.
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          On 200 prompts it had never seen, it sent 1 of 100 hard tasks to light by mistake, and
          recognised 72 of 100 small ones. An AI model wrote those prompts, and real ones are
          messier. It understands English only; other scripts go to heavy unless you make a group
          for them.
        </p>
      </div>
    </section>
  );
}

function Panel({ name, list, className }: { name: string; list: string[]; className: string }) {
  return (
    <div
      className={`flex min-h-96 flex-col justify-between gap-12 rounded-[2rem] p-7 text-white sm:p-10 lg:min-h-[34rem] ${className}`}
    >
      <h3 className="text-[clamp(4rem,8.5vw,8rem)] leading-[0.8] font-bold tracking-[-0.055em]">{name}</h3>
      <ul className="grid gap-1.5 text-xl font-medium md:text-2xl">
        {list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Photo({ src, alt, className = "" }: { src: typeof road; alt: string; className?: string }) {
  return (
    <div className={`relative min-h-64 overflow-hidden rounded-[2rem] sm:min-h-96 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        placeholder="blur"
        sizes="(min-width: 1440px) 820px, (min-width: 1024px) 58vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
