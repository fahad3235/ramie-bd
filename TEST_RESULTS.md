# Test results — ramie-bd (run #770, 2026-12-28)

- `node tests/run-tests.js` — **63/63 unit tests passed** (exit 0).
  Covers: data shape/bilingual/sourced (9 facts, 8 uses, 6 process items,
  8 quiz), honesty strings (China ~95% / 58,100 t 2024; BD no verified
  series, no BJRI varieties; retting does not degum, gum 20–35%; yield
  sources apart; cell length 40–250 mm vs jute), planner arithmetic
  hand-checked (1 ha @40,000 clumps/ha, 3 cuts, 25% gum loss → dry stem
  3.4–4.5 t, undegummed 1,208.9–1,600 kg, degummed 906.7–1,200 kg, per-cut
  top 400 kg; value at Tk 200/kg top Tk 240,000; 33 decimal = 1 bigha;
  0.5×0.4 m = 50,000 clumps; gum-loss 0/40 and 6-cut edges), planner
  rejection cases (area, unit, density band 30,000–60,000, cuts 2–6 integer,
  gum loss 0–40, negative price), degumming calc (100 kg @25% → 25/75 kg;
  200 kg @35% → 70/130 kg; rejects gum >60), blend calc (200 kg @30% →
  60/140 kg; 0%/100% edges; rejects >100%), log validation incl.
  future-date rejection, export/import roundtrip and rejection cases,
  EN/BN digit formatting.
- `node tests/smoke.mjs` — **72/72 headless-Chromium checks passed**
  @1280 and @390 (exit 0): title, 6 tabs, বাংলা visible, 9 fact cards,
  58,100 t and BD-honesty strings present, no horizontal overflow
  (EN + বাংলা), uses filter/search/empty state, favourite persisted,
  planner outputs (40,000 clumps, 3.4–4.5 t stem, 1,209–1,600 undegummed,
  907–1,200 degummed, 302–400 per cut, Tk 181,333–240,000 at Tk 200/kg for
  1 ha), invalid plan rejected, degumming calc 25.0/75.0 + invalid rejected,
  blend calc 60.0/140.0 + invalid rejected, process checklist persisted,
  log add/future-reject, export tag, DELETE-gated erase, quiz flow,
  **0 network requests, 0 page errors**.
- Repair cycles: none — both suites green on first full run.
