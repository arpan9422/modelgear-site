"use client";

import Image from "next/image";
import { useState } from "react";
import workshop from "@/assets/photos/workshop.jpg";
import { File, Folder, Tree } from "@/components/ui/file-tree";

const FILES: Record<string, string> = {
  "config.yaml": "Your groups, their models and your settings. You can edit it by hand.",
  "modelgear.db":
    "Token counts, timings, models and reasons for each request, and your project notes. Never your prompts or the replies.",
  "page.json": "Your page password in a scrambled form that cannot be turned back.",
  token: "The local key your agents use. They never see your provider keys.",
  "bge-small-en-v1.5": "The 35 MB language model that judges tasks, downloaded once from Hugging Face.",
};

const FACTS = [
  "Provider keys stay in your system’s keychain, not in this folder.",
  "Your code goes to the providers you put in your groups, including backups.",
  "It takes API keys only. Claude Pro and Max logins are not accepted.",
  "Anthropic does not support using Claude Code with other companies’ models.",
  "The savings are worked out from one person’s sessions, not from a bill. Yours will differ.",
];

export function Storage() {
  const [file, setFile] = useState("modelgear.db");
  const pick = (name: string) => (
    <File value={name} handleSelect={setFile} className="px-2 py-1.5 text-base md:text-lg">
      <span>{name}</span>
    </File>
  );
  return (
    <section id="storage" className="px-2 sm:px-6 md:px-10">
      <h2 className="max-w-5xl text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
        What it keeps stays on your computer
      </h2>
      <div className="mt-10 grid gap-5 md:mt-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-8 rounded-[2rem] bg-sheet p-6 sm:p-9">
          <Tree
            initialSelectedId="modelgear.db"
            initialExpandedItems={["home", "models"]}
            className="h-auto [&_svg]:size-5"
          >
            <Folder value="home" element=".modelgear" className="px-2 py-1.5 text-base md:text-lg">
              {pick("config.yaml")}
              {pick("modelgear.db")}
              {pick("page.json")}
              {pick("token")}
              <Folder value="models" element="models" className="px-2 py-1.5 text-base md:text-lg">
                {pick("bge-small-en-v1.5")}
              </Folder>
            </Folder>
          </Tree>
          <p aria-live="polite" className="mt-auto min-h-28 text-xl leading-snug font-medium">
            {FILES[file]}
          </p>
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-[2rem] sm:min-h-96">
          <Image
            src={workshop}
            alt="A workshop wall with every tool hanging in its place above a bench"
            fill
            placeholder="blur"
            sizes="(min-width: 1440px) 700px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h3 className="text-3xl font-bold tracking-tight md:text-4xl">Know this first</h3>
        <ul className="grid gap-4 text-xl leading-snug md:text-2xl">
          {FACTS.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
