# Ramie BD — রামি

Offline bilingual (English / বাংলা) guide to ramie (রামি, *Boehmeria nivea*,
nettle family Urticaceae) for Bangladesh — a very strong, silky bast fibre
evaluated honestly for growers and mills, in a country where it is **not** an
established field crop in verified sources. Factory run #770 (2026-12-28,
11:00 slot).

**Live:** https://fahad3235.github.io/ramie-bd/ (once Pages is enabled)
**Repo:** https://github.com/fahad3235/ramie-bd

## Problem

Ramie is easily confused with jute — but retting does not remove its gum,
chemical degumming is required, and no current Bangladeshi area/production
series could be verified. This app keeps every figure source-labelled and
dated where given, shows disagreeing sources apart instead of averaging them,
and never invents a Bangladeshi production figure, a price, a chemical
dosage/recipe, or a medical claim.

## Features

- **Guide** — 9 source-labelled facts: identity (nettle-family bast fibre
  from inner bark, native to eastern Asia, used ≥6,000 years); world
  production (China ~95%, world 58,100 t in 2024, FAO via textileschool;
  Japan/Taiwan/Philippines/Brazil/India also named); Bangladesh honesty (no
  verified current series; BJRI remit is jute & allied fibres via worldjute;
  no BJRI ramie varieties claimed); perennial propagation by
  rhizomes/cuttings with replanting after ~5–6 years (Assam/CRIJAF guidance);
  harvest 2–3 cuts/year (up to 6) at/just before flowering, cut just above
  lateral roots; processing (decorticate fresh, dry ribbon fast, three
  stages, retting does **not** degum — professional alkaline degumming; gum
  20–35% of raw ribbon, degumming loss up to ~25%); yield bands kept apart
  (dry stem 3.4–4.5 t/ha/year, 4.5 t → ~1,600 kg undegummed → ~1,200 kg
  degummed per ha/year vs Assam guidance 1,200–1,800 kg/ha/year); fibre
  character (among the strongest natural fibres, stronger wet, silky lustre,
  shape-holding, wrinkle-resistant — but stiff/brittle, low elasticity,
  breaks at repeated folds, hairy yarn, hard/expensive spinning; ultimate
  cells 40–250 mm vs jute 2–2.5 mm, lignin ~1% vs 11–26%); spacing/climate
  reports labelled (0.5×0.5 m = 40,000 clumps/ha, Hunan Wu 2021; density
  highest at 60,000, lowest at 30,000 clumps/ha; optimum temperature reports
  differ, 20–25 °C per Maiti & Singh; rainfall optimum 700–1,000 mm plains;
  standing water rots roots — a monsoon caution, not a Bangladeshi trial).
- **Uses** — 8 searchable/filterable cards (fabric/grass cloth, cotton
  blend, silk/wool blend, industrial sewing thread, fishing nets, filter
  cloth, canvas/packing, ornamental) with favourites, EN/বাংলা search.
- **Planner** — area in decimal/bigha/acre/hectare × spacing (0.5×0.5 m,
  0.5×0.4 m, or custom 30,000–60,000 clumps/ha) × cuts/year (2–6) ×
  degumming weight-loss % (default 25, validated 0–40): clumps needed, dry
  stem band, undegummed estimate (scaled proportionally from 4.5 t stem →
  1,600 kg, labelled), degummed band, per-cut degummed, and value at *your*
  price only. Plus a degumming mini-calculator (raw ribbon kg + gum %,
  guidance band 20–35, validated 0–60 → gum kg + degummed kg) and a blend
  calculator (total kg + ramie % → ramie kg + other kg). All labelled
  estimates; validated inputs.
- **Process** — 6-item persisted safety/process checklist (decorticate
  fresh, dry ribbon fast, degumming as a professional alkaline process with
  PPE/effluent planning and no home recipe, drainage/no standing water,
  harvest timing at flowering, replanting after 5–6 years).
- **Log & data** — plant / cut / decorticate / degum / sell log in
  localStorage (future dates rejected, totals by kind), JSON export/strict
  import, typed-DELETE erase.
- **Quiz** — 8 bilingual questions with explanations and persisted best
  score.
- EN/বাংলা toggle persisted, Bengali digits, zero network requests, 390 px
  mobile layout.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. `js/core.js` holds the
data and pure logic (also loadable in Node for tests); `js/app.js` renders.

## Prerequisites / install / run

Any modern browser. Clone and open `index.html`, or serve the folder:

```bash
git clone https://github.com/fahad3235/ramie-bd.git
cd ramie-bd
python3 -m http.server 8000   # then http://localhost:8000
```

No environment variables, no API keys, no secrets.

## Testing

```bash
node tests/run-tests.js   # 63 unit tests
node tests/smoke.mjs      # 72 headless-Chromium checks @1280 + @390
```

Smoke tests need the Playwright-cached Chromium headless shell
(`~/.cache/ms-playwright/chromium_headless_shell-*`). Real results are in
`TEST_RESULTS.md`.

## Deployment

Static site — GitHub Pages from `main` root, or any static host.

## Limitations

- No current Bangladeshi ramie area/production series was verified; ramie is
  not presented as an established Bangladeshi field crop, and no BJRI ramie
  varieties are claimed. BJRI's remit (jute & allied fibres) is stated via
  worldjute.
- Planner bands come from the named sources in other soils and seasons
  (undegummed fibre scaled proportionally from the reported 4.5 t → 1,600 kg
  figure); they are planning estimates, not yield promises. The Assam
  1,200–1,800 kg/ha/year guidance is shown apart, not averaged in.
- No live prices (value uses only a price you type), no chemical
  dosages/recipes for degumming (professional alkaline process only), no
  medical claims. Climate figures are labelled trial/guidance reports, and
  the standing-water warning is general guidance, not a Bangladeshi trial.

## Status

Built and tested locally (63/63 unit, 72/72 smoke). Publication status is
recorded in the factory ledger.
