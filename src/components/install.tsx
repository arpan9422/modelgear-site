"use client";

import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import dusk from "@/assets/photos/dusk.jpg";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal";
import { useStill } from "@/lib/browser";
import { site } from "@/site";

const STEPS = [
  ...(site.repo ? [{ command: `git clone ${site.repo}`, text: "Get the code, then open its folder." }] : []),
  { command: "uv sync", text: "Installs what it needs. You need Python 3.11 or later, and uv." },
  {
    command: "uv run modelgear ui",
    text: "Starts the router and opens its page. Choose a password, then add a provider and its key.",
  },
  {
    command: "uv run modelgear attach claude-code",
    text: "In a second terminal. It shows its changes to Claude Code first. Restart Claude Code to use it.",
  },
];

export function Install() {
  return (
    <section
      id="install"
      className="relative isolate overflow-hidden rounded-[2rem] text-white md:rounded-[2.75rem]"
    >
      <Image
        src={dusk}
        alt=""
        fill
        placeholder="blur"
        sizes="(min-width: 1440px) 1400px, 100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[#0d141b]/72" />
      <div className="grid gap-12 p-6 sm:p-10 md:p-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
            Set it up in {STEPS.length === 3 ? "three" : "four"} commands
          </h2>
          {!site.repo && (
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
              modelgear is not published yet. These work inside its project folder.
            </p>
          )}
          <ol className="mt-10 grid gap-8">
            {STEPS.map(({ command, text }, i) => (
              <li key={command} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3">
                <span aria-hidden="true" className="pt-2 text-2xl font-bold">
                  {i + 1}
                </span>
                <div>
                  <CopyLine text={command} />
                  <p className="mt-2 max-w-md leading-relaxed text-white/85">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid content-end gap-4">
          <Log />
          <p className="text-white/85">Two real requests, as modelgear’s terminal reports them.</p>
        </div>
      </div>
    </section>
  );
}

function CopyLine({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // The browser refused. The command can still be selected by hand.
    }
  };
  return (
    <div className="flex items-start gap-2 rounded-xl bg-white/12 pl-4">
      <code className="min-w-0 flex-1 py-2.5 font-mono break-words">{text}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : `Copy ${text}`}
        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl outline-white hover:bg-white/20"
      >
        {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
      </button>
    </div>
  );
}

// From modelgear's README.
const LOG = [
  ["head", "16:51:06 #8 main -> heavy: groq/openai/gpt-oss-120b"],
  ["", "ok in 5.7 s, first words after 1.2 s"],
  ["", "tokens: 97 in, 3,000 out (345 thinking), 674 tokens/s"],
  ["why", "why: new task: complex work, looks hard"],
  ["head", "17:53:33 #3 main -> heavy: openrouter/nvidia/nemotron-3.5-lightning:free"],
  ["", "ok in 2.8 s"],
  ["", "tokens: 4,025 in (52% from cache), 107 out (104 thinking), free"],
  ["why", "why: same task; kept on nvidia/nemotron-3.5-lightning:free to reuse its cache"],
];

function Log() {
  const still = useStill();
  const line = "text-[0.8125rem] leading-relaxed break-words whitespace-pre-wrap sm:text-[0.9375rem]";
  return (
    <Terminal
      key={String(still)}
      sequence={!still}
      className="h-auto max-h-none max-w-none border-white/15 bg-[#101820]/95 text-left"
    >
      {still ? (
        <span className={line}>$ uv run modelgear start</span>
      ) : (
        <TypingAnimation duration={35} className={line}>
          $ uv run modelgear start
        </TypingAnimation>
      )}
      {LOG.map(([kind, text]) => (
        <AnimatedSpan
          key={text}
          className={`${line} ${kind === "head" ? "mt-3 text-[#eb9dba]" : kind === "why" ? "text-[#7cc0ec]" : "text-white/85"}`}
        >
          {text}
        </AnimatedSpan>
      ))}
    </Terminal>
  );
}
