# Interview Evolution

![Node.js 22](https://img.shields.io/badge/Node.js-22-43853D?logo=nodedotjs&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-111827?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Chart.js 4](https://img.shields.io/badge/Chart.js-4-FF6384?logo=chartdotjs&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-Retool_tokens-151515)
[![Next.js CI](https://github.com/BasuGM/Interview-Questions-Comparison-Basic/actions/workflows/nextjs.yml/badge.svg)](https://github.com/BasuGM/Interview-Questions-Comparison-Basic/actions/workflows/nextjs.yml)

**Same craft. Higher bar.** Interview Evolution is a single-page dashboard of how frontend interview expectations shift from 6+ to 8+ years in the Indian product and GCC market, targeting ₹40–70+ LPA.

- **Read the directional signal.** Machine coding and JavaScript still eliminate candidates; system design and production ownership separate senior offers.
- **Keep DSA in proportion.** Algorithms sit near 10% of both source sets. 50–75 medium problems is enough for most pure frontend targets.
- **Inspect every row.** Filter the 30 + 45 source questions, search company, role, round, topic, or prompt, and treat every percentage as directional.

![Interview Evolution hero illustration of two hairline bar clusters comparing earlier and recent interview loops](docs/images/hero.jpg)

**Home.** The overview states the target band, the sample-size warning, and the three core findings.

Live site: [https://basugm.github.io/Interview-Questions-Comparison-Basic/](https://basugm.github.io/Interview-Questions-Comparison-Basic/)

## Quick start

Use Node.js 22 or later. Python 3 serves the static export locally.

```sh
npm ci
npm run dev
```

Open [Interview Evolution in development](http://localhost:3000/). Build and preview the production export with these commands.

```sh
npm run build
npm run serve
```

Open [the static preview](http://127.0.0.1:8080/). The build writes the site to `out/`. Charts, fonts, and the embedded question rows are bundled; the dashboard does not fetch the CSVs at runtime.

## Screens

![Overview with the sample-size warning, dataset counts, and the three core findings](docs/images/overview.jpg)

**Overview.** Sticky section navigation, the ₹40–70+ LPA target, and a warning that both CSVs are small and biased.

![Category comparison chart and table for 6+ versus 8+ question shares](docs/images/categories.jpg)

**Categories.** Grouped shares for JavaScript, React, system design, DSA, behavioural prompts, and the remaining buckets, with the machine-coding caveat called out.

![Preparation allocation stacked bars and the four target scenarios](docs/images/prep.jpg)

**Preparation.** Four scenarios, each summing to 100%, plus the highest-ROI skill list.

![Raw data explorer filtered to the 6+ set with a live search](docs/images/explorer.jpg)

**Explorer.** Dataset pills, live search, and a visible-row count over the exact source questions.

## Stack

| Area | Tools |
| --- | --- |
| Application | Next.js App Router, React, Node.js |
| Language and styling | TypeScript, CSS custom properties, Figtree, Space Grotesk |
| Charts | Chart.js |
| Data | Embedded 6+ and 8+ question rows, derived category and round shares |
| Delivery | ESLint, GitHub Actions, GitHub Pages |

## Architecture

The dashboard is a static Next.js export. The page composes nine sections. Client islands handle navigation, charts, verdicts, and the explorer. All analysis numbers are derived from the embedded rows or from the preparation notes.

```mermaid
flowchart TB
  subgraph sources [Embedded sources]
    Six[6+ extract: 30 questions]
    Eight[8+ extract: 45 questions]
    Notes[Preparation notes and roadmap]
  end

  subgraph app [Next.js page]
    Page[app/page.tsx]
    Data[lib/data.ts]
    Nav[Sticky nav and scroll-spy]
    Charts[Chart.js canvases]
    Verdicts[Expandable verdicts]
    Explorer[Dataset filter and search]
  end

  subgraph delivery [Static delivery]
    Export[out/]
    Pages[GitHub Pages]
  end

  Six --> Data
  Eight --> Data
  Notes --> Data
  Data --> Page
  Page --> Nav
  Page --> Charts
  Page --> Verdicts
  Page --> Explorer
  Page --> Export
  Export --> Pages
```

### Explorer flow

```mermaid
flowchart LR
  Rows[75 embedded questions] --> Dataset{All / 6+ / 8+}
  Dataset --> Search[Live search]
  Search --> Count[Visible row count]
  Count --> Table[Company, role, round, topic, question]
```

## Data

| Set | Questions | Reports | Notes |
| --- | --- | --- | --- |
| 6+ | 30 | 8 | Flipkart, Razorpay, Swiggy, Kotak. Experience years missing. |
| 8+ | 45 | 4 | Rippling 2021, Compass 2021, Gojek 2021, Cloudflare 2025. Compass contributes 15 of 45. |

Preparation allocations, the three-year roadmap, and the highest-ROI skills come from the analysis notes. Both CSVs are small and non-representative.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
```

## GitHub Actions and Pages

[Next.js CI](.github/workflows/nextjs.yml) runs lint, type checks, and the static build on pushes and pull requests to `main`. It verifies both origin-root and Pages project-path builds.

[Deploy Interview Evolution to Pages](.github/workflows/pages.yml) builds `out/` with GitHub Pages’ configured base path and deploys it through the `github-pages` environment. It runs on pushes to `main` and can also be run manually from that branch. The repository’s Pages source is set under **Settings → Pages → Build and deployment → Source → GitHub Actions**.

To preview the project-site export locally, pass the same path to the build and server.

```sh
NEXT_PUBLIC_BASE_PATH=/Interview-Questions-Comparison-Basic npm run build
NEXT_PUBLIC_BASE_PATH=/Interview-Questions-Comparison-Basic npm run serve
```

Open [the project-site preview](http://127.0.0.1:8080/Interview-Questions-Comparison-Basic/). For an origin-root export, omit the variable from both commands. Set `INTERVIEW_PORT` to choose a different local preview port.
