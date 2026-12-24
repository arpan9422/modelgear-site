import Image from "next/image";
import climb from "@/assets/photos/climb.jpg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[min(86svh,860px)] scroll-mt-24 items-end overflow-hidden rounded-[2rem] text-white md:rounded-[2.75rem]"
    >
      <Image
        src={climb}
        alt="A cyclist climbing a mountain road, with glaciers behind"
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="(min-width: 1440px) 1400px, 100vw"
        className="-z-20 object-cover object-[72%_60%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#101820]/95 via-[#101820]/65 via-55% to-transparent lg:bg-linear-to-tr lg:from-[#101820]/95 lg:via-[#101820]/40 lg:via-45%" />
      <div className="grid w-full gap-7 p-6 pt-72 sm:p-10 sm:pt-80 md:p-14 lg:max-w-3xl lg:gap-8 lg:pt-20">
        <h1 className="text-[clamp(2.75rem,6.7vw,6.25rem)] leading-[0.93] font-bold tracking-[-0.045em]">
          Small jobs don’t need your biggest model
        </h1>
        <div className="grid gap-7">
          <p className="max-w-lg text-lg leading-relaxed md:text-xl">
            modelgear sits between your coding agent and your model providers. It reads each new
            task and picks the gear: a strong model for the climb, a cheap one for the flat.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#install"
              className="flex h-13 items-center rounded-full bg-white px-7 text-lg font-semibold text-[#1b2430] outline-white hover:bg-[#dcecf7]"
            >
              Install it
            </a>
            <a
              href="#decide"
              className="flex h-13 items-center rounded-full border-2 border-white px-7 text-lg font-semibold outline-white hover:bg-white hover:text-[#1b2430]"
            >
              See it decide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
