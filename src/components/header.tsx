"use client";

import { useTheme } from "next-themes";
import Link from "next/link";
import { GearMark, Logo } from "@/components/marks";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { useMounted } from "@/lib/browser";
import { site } from "@/site";

const LINKS = [
  ["/#decide", "How it decides"],
  ["/benchmark", "Benchmark"],
  ["/#screens", "The page"],
  ["/#providers", "Providers"],
  ["/#helpers", "Helpers"],
  ["/#storage", "Your data"],
];

export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  // The server cannot know the theme, so the first paint assumes light.
  const mounted = useMounted();
  const theme = mounted && resolvedTheme === "dark" ? "dark" : "light";
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center gap-2 px-5 sm:gap-8 sm:px-8">
        <Link href="/#top" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <GearMark />
          modelgear
        </Link>
        <nav aria-label="Sections" className="ml-auto hidden gap-5 whitespace-nowrap lg:flex xl:gap-7">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="font-medium underline-offset-4 hover:underline">
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2 lg:ml-0">
          <AnimatedThemeToggler
            theme={theme}
            onThemeChange={setTheme}
            aria-label={theme === "dark" ? "Use the light theme" : "Use the dark theme"}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-muted max-[359px]:hidden [&_svg]:size-5"
          />
          {site.repo && (
            <a
              href={site.repo}
              title="modelgear on GitHub"
              className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full font-semibold hover:bg-muted sm:border-2 sm:px-4 lg:px-0 xl:px-4"
            >
              <Logo name="github" />
              <span className="max-sm:sr-only lg:max-xl:sr-only">GitHub</span>
            </a>
          )}
          <Link
            href="/#install"
            className="flex h-11 items-center rounded-full bg-foreground px-4 font-semibold sm:px-5 text-background hover:bg-foreground/85"
          >
            Install
          </Link>
        </div>
      </div>
    </header>
  );
}
