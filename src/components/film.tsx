"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import poster from "@/assets/film-poster.jpg";

/** The launch film. It downloads only when someone plays it, and its subtitles are in the picture. */
export function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Safari only allows sound when play() runs inside the click itself.
  function start() {
    setStarted(true);
    video.current?.play().catch(() => {});
    video.current?.focus();
  }

  return (
    <section id="film" aria-labelledby="film-title" className="scroll-mt-24">
      <h2
        id="film-title"
        className="max-w-4xl px-2 pb-8 text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em] sm:px-6 md:px-10"
      >
        See it drawn in two minutes
      </h2>
      {/* Never taller than the window, so the whole picture and its controls stay in view. */}
      <div className="relative mx-auto aspect-video max-w-[calc((100svh-7rem)*16/9)] overflow-hidden rounded-2xl bg-[#fbf9f4] sm:rounded-[2rem]">
        <video
          ref={video}
          src="/modelgear-launch.mp4"
          preload="none"
          playsInline
          controls={started}
          tabIndex={started ? 0 : -1}
          aria-label="The modelgear launch film, with subtitles"
          className="absolute inset-0 size-full"
        />
        {!started && (
          <button
            type="button"
            onClick={start}
            aria-label="Play the launch film, 2 minutes, with sound"
            className="group absolute inset-0 cursor-pointer rounded-[inherit] -outline-offset-4"
          >
            <Image
              src={poster}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1440px) 1400px, 100vw"
              className="object-cover"
            />
            <span className="absolute top-1/2 left-1/2 flex h-11 -translate-1/2 items-center gap-2 rounded-full bg-[#1b2430] pr-5 pl-4 text-base font-semibold whitespace-nowrap text-white transition-transform group-hover:scale-105 motion-reduce:transition-none sm:h-18 sm:gap-3 sm:pr-9 sm:pl-8 sm:text-2xl">
              <Play aria-hidden="true" className="size-4 fill-current sm:size-7" />
              Play the film
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
