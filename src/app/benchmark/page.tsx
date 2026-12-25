import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bars, Figure, Grid, Lines, Pairs, Split } from "@/components/charts";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { bill, cost, delay, failures, kept, moving, right } from "@/data/benchmark";
import { site } from "@/site";

const description =
  "What modelgear saved on two weeks of real coding, how it copes when a provider breaks, and where it does not help.";

export const metadata: Metadata = {
  title: "Benchmark: modelgear",
  description,
  openGraph: {
    title: "Benchmark: modelgear",
    description,
    type: "website",
    // These settings replace the shared ones, so the picture has to be named again.
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
  },
};

const dollars = (value: number) => `$${value.toFixed(2)}`;
const percent = (value: number) => `${value}%`;
const across = delay.tokens.map((n) => Math.log(n / 1000) / Math.log(200));

const LIMITS = [
  "The 21% is calculated. The sizes and times of the calls are real; Claude’s cache and prices are simulated. Checked against what the calls really used, the simulation came out 4% high.",
  "Keeping the cache alive has only been tested against a stand-in, not yet on the real Claude API.",
  "The sessions come from one person and one project. If you pause less or keep chats short, the cache saves you less and choosing models saves you more.",
  "The test answers come from two small open models, priced as Claude. Opus and Haiku were not compared.",
  "An AI model wrote the 27 test tasks and their hidden tests.",
];

export default function Page() {
  return (
    <>
      <Header />
      <main id="top" className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] scroll-mt-24 gap-24 px-5 pt-10 sm:px-11 md:gap-36 md:px-15 md:pt-16">
        <div>
          <h1 className="max-w-5xl text-[clamp(2.75rem,6.7vw,6.25rem)] leading-[0.93] font-bold tracking-[-0.045em]">
            What modelgear saves, and where it doesn’t
          </h1>
          <div className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
            <Figure
              title="21% less for the same 66 tasks"
              about="Two real Claude Code sessions over two weeks, 852 model calls, at Claude’s API prices."
              table={{
                head: ["", "Cost", "Compared"],
                rows: cost.map(({ label, value, note }) => [label, dollars(value), note]),
              }}
            >
              <Bars rows={cost} unit="$" max={128.4} />
            </Figure>
            <div className="grid content-center gap-5 text-lg leading-relaxed md:text-xl">
              <p>
                We replayed two weeks of one person’s real work through modelgear and priced every
                call, with it and without it.
              </p>
              <p>
                Choosing models saved 2%. The rest came from keeping Claude’s memory of the chat
                alive through your pauses, so you pay to store it far less often.
              </p>
              <p className="text-muted-foreground">
                It isn’t always cheaper. The longer session saved 22%, but a short one with no long
                pauses cost 9% more: $2.85 in place of $2.61.
              </p>
            </div>
          </div>
        </div>

        <Part
          title="A third of the bill was paying twice"
          text="With an API key, Claude forgets a chat five minutes after its last request. Your next message stores all of it again, at 25 times the price of reading it on Opus. That happened 34 times, and in 26 of them the pause was under half an hour."
        >
          <div className="grid gap-5 lg:grid-cols-2">
            <Figure title="Where $128 went" about="The bill without modelgear, by what was charged.">
              <Split parts={bill} />
            </Figure>
            <Figure
              title="Half an hour is about right"
              about="Saved by keeping the cache alive, by how long it goes on after your last message."
              table={{
                head: ["Kept alive for", "Saved"],
                rows: kept.minutes.map((n, i) => [`${n} minutes`, percent(kept.saved[i])]),
              }}
            >
              <Lines
                label="Percent saved by minutes kept alive"
                at={kept.minutes.map((n) => n / 120)}
                names={kept.minutes.map((n) => `${n} minutes`)}
                marks={["0", "10", "", "30", "60", "120"]}
                axis="Minutes kept alive"
                series={[{ name: "saved", values: kept.saved, ours: true }]}
                ticks={[0, 5, 10, 15, 20, 25]}
                unit="%"
              />
            </Figure>
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            modelgear repeats the last request every four and a half minutes, without asking for an
            answer, for up to 30 minutes. In a chat of 250,000 tokens that costs about 5 cents each
            time. You can turn it off.
          </p>
        </Part>

        <Part
          title="Changing model pays in short chats"
          text="A small model has to read the whole chat before it can help. In a short chat that is nothing. In a very long one it can cost more than the task saves, so modelgear stays where it is. Half of the calls in these sessions carried over 250,000 tokens."
        >
          <Figure
            title="What one task costs on the small model instead"
            about="Moving from Opus to Haiku in the middle of a chat, then going back. Blue is cheaper, orange is dearer."
          >
            <Grid {...moving} />
          </Figure>
        </Part>

        <Part
          title="When a provider breaks, work goes on"
          text="200 requests for each kind of trouble. Without modelgear, each was tried three times, as the official libraries do. With it, there was one backup provider."
        >
          <Figure
            title="Requests answered, out of 200"
            about="A reply that breaks off halfway cannot be rescued, because your agent has already seen part of it."
            table={{
              head: ["", "Without", "With modelgear"],
              rows: failures.map(({ label, direct, modelgear }) => [label, direct, modelgear]),
            }}
          >
            <Pairs rows={failures} total={200} />
          </Figure>
        </Part>

        <Part
          beside
          title="You won’t notice the wait"
          text="modelgear reads each request before passing it on. That takes 11 to 63 milliseconds, while a model usually needs a second or more to start answering."
        >
          <Figure
            title="Added delay"
            about="Typical delay on one Windows laptop. With 8 requests at the same moment it was 0.25 seconds."
            table={{
              head: ["Chat size", "New task", "Same task"],
              rows: delay.tokens.map((n, i) => [
                `${n.toLocaleString("en")} tokens`,
                `${delay.fresh[i]} ms`,
                `${delay.same[i]} ms`,
              ]),
            }}
          >
            <Lines
              label="Added delay in milliseconds by chat size"
              at={across}
              names={delay.tokens.map((n) => `${n.toLocaleString("en")} tokens`)}
              marks={["1K", "10K", "50K", "200K"]}
              axis="Chat size in tokens (log scale)"
              series={[
                { name: "new task", values: delay.fresh, ours: true },
                { name: "same task", values: delay.same },
              ]}
              ticks={[0, 20, 40, 60, 80]}
              unit=" ms"
            />
          </Figure>
        </Part>

        <Part
          beside
          title="Equally good answers? Not proven"
          text="27 coding tasks, each asked twice of a strong and a small open model, and marked by hidden tests. No hard task went to the small model. Even so, modelgear did no better than a coin toss here. With so few tasks, all of these gaps could be chance."
        >
          <Figure
            title="Answers that passed the tests"
            about="By how the model was chosen."
            table={{
              head: ["", "Right", "Cost saved"],
              rows: right.map(({ label, value, saved }) => [label, percent(value), saved]),
            }}
          >
            <Bars rows={right} unit="%" max={100} />
          </Figure>
        </Part>

        <section aria-labelledby="limits" className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 id="limits" className="text-3xl font-bold tracking-tight md:text-4xl">
              How far to trust this
            </h2>
            {site.repo && (
              <p className="mt-5 grid justify-items-start gap-2 text-lg font-medium">
                <a href={`${site.repo}/blob/main/bench/REPORT.md`} className="underline underline-offset-4">
                  Read the full report
                </a>
                <a href={`${site.repo}/tree/main/bench`} className="underline underline-offset-4">
                  Run it on your own sessions
                </a>
              </p>
            )}
          </div>
          <ul className="grid gap-5 text-xl leading-snug">
            {LIMITS.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Part({
  title,
  text,
  beside,
  children,
}: {
  title: string;
  text: string;
  /** Puts the chart next to the text where there is room. */
  beside?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={beside ? "grid gap-9 lg:grid-cols-[1fr_1.35fr] lg:gap-16" : ""}>
      <div>
        <h2 className="max-w-4xl text-[clamp(2.1rem,4.4vw,4rem)] leading-none font-bold tracking-[-0.04em]">
          {title}
        </h2>
        <p className={`mt-5 max-w-3xl text-lg leading-relaxed md:text-xl ${beside ? "" : "mb-9"}`}>{text}</p>
      </div>
      {children}
    </section>
  );
}
