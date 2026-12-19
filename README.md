# One-pager template

A letter-size capability one-pager you write in HTML and ship as a PDF. One build command inlines the styles and icons, renders an edge-to-edge US Letter PDF, and tells you if the content runs off the page.

![Sample one-pager built with this template](docs/preview.png)

*The sample above is demo content for a fictional company. Its figures are placeholders.*

| | |
|---|---|
| **Name** | One-pager template |
| **Problem** | Capability one-pagers were rebuilt from scratch each time, drifted off-brand, and broke when printed. |
| **For** | Commercial and business-development teams who send one-page capability briefs to buyers, especially in healthcare and life sciences. |
| **What it does** | Gives you a set of layout blocks (outcome cards, workflow stages with icons, figure rows, a step flow, a closing call to action) for a single 8.5 × 11 sheet. The build inlines everything into one self-contained HTML file, renders the PDF, and flags overflow. On phones the sheet reflows into one column. |
| **Built with** | HTML and CSS, Node.js, Playwright (headless Chromium) for PDF rendering. Built with AI coding tools, mainly Claude Code. |
| **Status** | Live. The same template produces the one-pagers used at [PHAGE](https://phageco.com). |
| **Shareable publicly** | Yes. This repo holds the template and a demo page only, with no client content. |

## How to run

You need [Node.js](https://nodejs.org) 18 or later.

```sh
npm install
npm run setup     # downloads the Chromium build Playwright uses for PDFs
npm run example   # builds examples/example.html and examples/example.pdf
```

To make your own page:

1. Copy `examples/example.src.html` to a new file, for example `pages/my-brief.src.html`, and rewrite the content.
2. Build it:
   ```sh
   node template/build.js pages/my-brief.src.html out my-brief
   ```
   This writes `out/my-brief.html` and `out/my-brief.pdf` and prints `ok`, or `OVERFLOW` if the sheet is too tall. Cut words until it says `ok`.

Keep your real pages out of this repo: `out/` and `private/` are ignored by git.

## Building blocks

All styles live in `template/onepager.css`. Change the colour variables at the top (`--navy`, `--green` and friends) to apply your own brand.

| Class | What it gives you |
|---|---|
| `.hd` | Header band with your name or logo on the left and a short label on the right |
| `.dest` / `.d` | Three outcome cards: who gets what |
| `.stages` / `.stage` | Workflow stages as chevron headers with line items under each. Add `.icons` for line icons in place of numbers, or `.map` for a three-column map with flat headers |
| `.stage.govrow` | A full-width governance row inside `.stages` |
| `.menu` / `.uc` | Numbered use-case tiles |
| `.figs` / `.g` | Big-figure rows. Use `.figrow` for three figures in one row |
| `.steps` | Chevron step flow. `.f` highlights a step, `.gv` marks the governance end, `.stack` makes it vertical |
| `.two`, `.sec` | Two-column row and section spacing |
| `.ft` | Closing band with a call-to-action button |

Icons come from `template/icons.json`. Reference one as `<svg class="ic"><use href="#i-name"/></svg>` and the build adds only the icons a page uses.

## Writing rules that keep a one-pager readable

- Sell the destination, not the specs: lead with outcomes for named roles.
- Aim for 200 to 250 words on the sheet.
- No citations on the sheet. Keep sources in supporting materials, and only show figures you can source.
- No partner or vendor names.
- Close with how the work is governed, then one clear ask.

## License

MIT. See [LICENSE](LICENSE).
