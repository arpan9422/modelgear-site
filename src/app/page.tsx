import { Bench } from "@/components/bench";
import { Decide } from "@/components/decide";
import { Extras } from "@/components/extras";
import { Film } from "@/components/film";
import { Footer } from "@/components/footer";
import { Gears } from "@/components/gears";
import { Header } from "@/components/header";
import { Helpers } from "@/components/helpers";
import { Hero } from "@/components/hero";
import { Install } from "@/components/install";
import { Providers } from "@/components/providers";
import { Screens } from "@/components/screens";
import { Storage } from "@/components/storage";

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto grid max-w-[1440px] gap-28 px-3 sm:px-5 md:gap-40">
        <Hero />
        <Film />
        <Decide />
        <Gears />
        <Bench />
        <Screens />
        <Providers />
        <Helpers />
        <Extras />
        <Storage />
        <Install />
      </main>
      <Footer />
    </>
  );
}
