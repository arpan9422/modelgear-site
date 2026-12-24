import { site } from "@/site";

const LINKS = [
  ["Source code", site.repo],
  ["Package", site.pypi],
  ["Documentation", site.docs],
].filter(([, href]) => href);

const PHOTOS = [
  ["Azmil Murad", "azmilmurad"],
  ["Adrian Schledorn", "aemes"],
  ["Alexandra", "alexandra_p_d"],
  ["Andreas Conrad", "frontrowsociety_net"],
  ["camera obscura", "cameraobscura2000"],
  ["Tim Mossholder", "timmossholder"],
  ["Annie Spratt", "anniespratt"],
];

export function Footer() {
  return (
    <footer className="mx-auto mt-28 max-w-[1440px] overflow-hidden px-5 pb-8 sm:px-11 md:mt-40 md:px-15">
      <div className="grid gap-8 leading-relaxed text-muted-foreground lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="grid content-start gap-3">
          <p>Licensed under Apache-2.0. An independent project, not affiliated with Anthropic.</p>
          {LINKS.length > 0 && (
            <ul className="flex flex-wrap gap-5 font-medium text-foreground">
              {LINKS.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="underline underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid content-start gap-2 text-[13px]">
          <p>
            Company names and logos belong to their owners and only show which service is meant. Logos
            from Lobe Icons.
          </p>
          <p>
            Photos on Unsplash by{" "}
            {PHOTOS.map(([name, user], i) => (
              <span key={user}>
                {i > 0 && (i === PHOTOS.length - 1 ? " and " : ", ")}
                <a href={`https://unsplash.com/@${user}`} className="underline underline-offset-4">
                  {name}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="mt-14 -ml-[0.05em] text-[min(18.2vw,18rem)] leading-[1.05] font-bold tracking-[-0.065em] select-none"
      >
        modelgear
      </p>
    </footer>
  );
}
