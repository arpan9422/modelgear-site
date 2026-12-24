"use client";

import Image, { type StaticImageData } from "next/image";
import { Tabs } from "radix-ui";
import catalogDark from "@/assets/screens/catalog-dark.webp";
import catalogDarkPhone from "@/assets/screens/catalog-dark-phone.webp";
import catalogLight from "@/assets/screens/catalog-light.webp";
import catalogLightPhone from "@/assets/screens/catalog-light-phone.webp";
import modelsDark from "@/assets/screens/models-dark.webp";
import modelsDarkPhone from "@/assets/screens/models-dark-phone.webp";
import modelsLight from "@/assets/screens/models-light.webp";
import modelsLightPhone from "@/assets/screens/models-light-phone.webp";
import quotaDark from "@/assets/screens/quota-dark.webp";
import quotaDarkPhone from "@/assets/screens/quota-dark-phone.webp";
import quotaLight from "@/assets/screens/quota-light.webp";
import quotaLightPhone from "@/assets/screens/quota-light-phone.webp";
import { Safari } from "@/components/ui/safari";

const SCREENS = [
  {
    name: "quota",
    label: "Free quota",
    text: "What is left of each free allowance, when it fills up again, and which model answers next.",
    alt: "The free quota section: bars showing requests and tokens left at Groq and OpenRouter",
    wide: [quotaLight, quotaDark],
    phone: [quotaLightPhone, quotaDarkPhone],
  },
  {
    name: "models",
    label: "Models",
    text: "The models in each group, in order. If the first one fails, the next one answers.",
    alt: "The Models page: a heavy and a light group, each with its models in order",
    wide: [modelsLight, modelsDark],
    phone: [modelsLightPhone, modelsDarkPhone],
  },
  {
    name: "catalog",
    label: "Providers",
    text: "Pick a provider and paste its key. modelgear tests the key before you rely on it.",
    alt: "The Providers page: a searchable list of providers with their logos",
    wide: [catalogLight, catalogDark],
    phone: [catalogLightPhone, catalogDarkPhone],
  },
];

export function Screens() {
  return (
    <section id="screens" className="rounded-[2rem] bg-panel-ink text-white md:rounded-[2.75rem] dark:bg-[#0f151c]">
      <Tabs.Root defaultValue="quota" className="grid gap-10 p-6 sm:p-10 md:p-14 lg:gap-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 className="text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
            Run it from a page in your browser
          </h2>
          <Tabs.List
            aria-label="Screens"
            className="flex flex-wrap gap-2 lg:justify-end"
          >
            {SCREENS.map(({ name, label }) => (
              <Tabs.Trigger
                key={name}
                value={name}
                className="h-12 cursor-pointer rounded-full px-5 text-lg font-semibold outline-white hover:bg-white/15 data-[state=active]:bg-white data-[state=active]:text-[#1b2430]"
              >
                {label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </div>
        {SCREENS.map(({ name, text, alt, wide, phone }) => (
          <Tabs.Content key={name} value={name} className="grid gap-6 rounded-xl outline-white">
            <p className="max-w-2xl text-xl leading-snug md:text-2xl">{text}</p>
            <Safari
              url="127.0.0.1:8787"
              className="hidden sm:block"
              screen={<Themed images={wide} alt={alt} sizes="(min-width: 1440px) 1290px, 92vw" />}
            />
            <div className="relative aspect-[390/700] overflow-hidden rounded-3xl sm:hidden">
              <Themed images={phone} alt={alt} sizes="90vw" />
            </div>
          </Tabs.Content>
        ))}
        <p className="text-white/75">Real screens, with sample numbers.</p>
      </Tabs.Root>
    </section>
  );
}

/** The light or the dark picture, whichever suits the site's theme. */
function Themed({ images: [light, dark], alt, sizes }: { images: StaticImageData[]; alt: string; sizes: string }) {
  return (
    <>
      <Image src={light} alt={alt} fill sizes={sizes} className="object-cover object-top dark:hidden" />
      <Image src={dark} alt={alt} fill sizes={sizes} className="hidden object-cover object-top dark:block" />
    </>
  );
}
