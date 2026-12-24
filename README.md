# modelgear website

The website of [modelgear](https://github.com/arpan9422/modelgear), a local router for coding agents. Built with Next.js, Tailwind CSS and [Magic UI](https://magicui.design).

## Run it

You need Node 22 or later.

```sh
git clone https://github.com/arpan9422/modelgear-site
cd modelgear-site
npm install
npm run dev      # http://localhost:3000
npm run build    # the finished site
npm run lint
```

Links to the site's address, the package and the documentation are set in [src/site.ts](src/site.ts). A button without a link does not appear.

## Where things are

| What | Where |
|---|---|
| Sections of the page | `src/components` |
| The benchmark page and its graphs | `src/app/benchmark`, `src/components/charts.tsx` |
| What the helpers may do, from modelgear's `docs/helpers.md` | `src/data/helpers.ts` |
| Benchmark numbers, from modelgear's `bench/REPORT.md` | `src/data/benchmark.ts` |
| Magic UI parts, some adapted | `src/components/ui` |
| Colours | `src/app/globals.css` |
| The 84 providers, from modelgear's `catalog.py` | `src/data/providers.ts` |
| Example tasks and modelgear's real answers | `src/data/decisions.ts` |
| Pictures of the product, with sample numbers | `src/assets/screens` |

## Credits

- Photos: [Unsplash](https://unsplash.com/license), free licence. Photographers are named in the footer.
- Logos: [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT). They are trademarks of their owners.
- Components: Magic UI (MIT). Font: Schibsted Grotesk (OFL).

## Contribute

Fixes are welcome as pull requests. Run `npm run lint` and `npm run build` first. Keep claims to what modelgear's README and benchmark report say, with their limits. Ideas about modelgear itself belong in [its own repository](https://github.com/arpan9422/modelgear).

## License

[Apache-2.0](LICENSE), except the photos and company logos named above.
