import { Plus } from "lucide-react";
import Image from "next/image";
import chainrings from "@/assets/photos/chainrings.jpg";
import { Logo } from "@/components/marks";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { type Kind, providers } from "@/data/providers";

const KINDS: [Kind, string][] = [
  ["maker", "Model makers"],
  ["gateway", "One key for many models"],
  ["host", "Hosts of open models"],
  ["cloud", "Your cloud account"],
  ["local", "On your own computer"],
];

export function Providers() {
  const drawn = providers.filter((p) => p.logo);
  const half = Math.ceil(drawn.length / 2);
  return (
    <section id="providers" className="grid gap-12 md:gap-16">
      <div className="relative isolate flex min-h-[30rem] items-end overflow-hidden rounded-[2rem] text-white md:min-h-[42rem] md:rounded-[2.75rem]">
        <Image
          src={chainrings}
          alt="Bicycle chainrings of many sizes laid out on dark metal"
          fill
          placeholder="blur"
          sizes="(min-width: 1440px) 1400px, 100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#14100f]/95 via-[#14100f]/55 to-[#14100f]/10" />
        <h2 className="flex flex-wrap items-end gap-x-8 gap-y-3 p-6 sm:p-10 md:p-14">
          <NumberTicker
            value={providers.length}
            className="text-[clamp(8rem,24vw,21rem)] leading-[0.72] font-bold tracking-[-0.07em] text-white"
          />
          <span className="max-w-sm text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            providers ready to add, and room for any other
          </span>
        </h2>
      </div>

      <div className="grid gap-4 overflow-hidden">
        {[drawn.slice(0, half), drawn.slice(half)].map((row, i) => (
          <Marquee
            key={row[0].name}
            aria-hidden="true"
            pauseOnHover
            repeat={2}
            reverse={i === 1}
            className="py-1 [--duration:90s] [--gap:3.25rem]"
          >
            {row.map(({ name, label }) => (
              <span key={name} className="flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-3xl">
                <Logo name={name} className="size-8" />
                {label}
              </span>
            ))}
          </Marquee>
        ))}
      </div>

      <div className="grid gap-10 px-2 sm:px-6 md:px-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="grid content-start gap-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            Your agent keeps one address. Behind it, modelgear translates messages, tools, images and
            streams for providers that use the OpenAI format.
          </p>
          <p>
            Tried with real models so far: OpenRouter, Groq and Ollama. The rest are built from their
            documentation and have not been tried with a real key.
          </p>
        </div>
        <div>
          {KINDS.map(([kind, title]) => {
            const list = providers.filter((p) => p.kind === kind);
            return (
              <details key={kind} className="group border-b-2 border-foreground/15 first:border-t-2">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-2xl font-semibold tracking-tight md:text-3xl [&::-webkit-details-marker]:hidden">
                  {title}
                  <span className="ml-auto font-normal text-muted-foreground tabular-nums">{list.length}</span>
                  <Plus aria-hidden="true" className="size-6 transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-prose pb-6 text-lg leading-relaxed text-muted-foreground">
                  {list.map((p) => p.label).join(", ")}
                </p>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
