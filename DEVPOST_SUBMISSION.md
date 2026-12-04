# FlavorForge Devpost Submission

## Elevator pitch

FlavorForge is an offline culinary chemistry notebook that turns recipe inputs into reaction curves, printable bench formulas, portable JSON, and audited process comparisons. It helps cooks explore heat, hydration, fermentation, starch, and espresso extraction without a server, an account, or a build step.

## Links

- Live Demo: https://draarivpatel-ui.github.io/flavorforge/
- Repository: https://github.com/draarivpatel-ui/flavorforge

## 60-second judge demo script

| Time | Judge action | What to point out |
| --- | --- | --- |
| 0:00-0:08 | Press `Run 30s Judge Demo` above the fold. | The coriander, orange, lemon scenario computes weighted compound overlap, checks the food-use boundary, and renders a live verdict card with a SHA-256 proof before any scrolling. |
| 0:08-0:18 | Choose `Warm then hot` in `Schedule preset`, press `Load preset`, then press `Analyze schedule`. | The editable stage JSON, exact conversion summary, and stage table demonstrate piecewise Arrhenius dose integration. |
| 0:18-0:28 | Open `2. Starch & Fermentation`, choose `Japonica / rice starch`, and move `Added water` or `Proofing cabinet temperature`. | Tm(H), 90 percent gelatinization, doubling time, relative metabolic rate, starch curves, and dough expansion respond together. |
| 0:28-0:36 | Open `3. Espresso Extraction`, change `Target solubles yield`, then press `Apply solved grind to burr slider`. | The bisection solver reports a reachable burr setting or honestly disables Apply when the target is outside the model range. |
| 0:36-0:46 | Open `4. Bench Formula Sheet`, edit `Formula title`, and inspect the starter and hydration panel. | Baker percentages scale into gram weights, hydration including starter is separated from added water, and the printable card includes the regime map. |
| 0:46-1:00 | Open `7. Process Lab`, press `Run verify and tamper demo`, then `Run self-tests`. | Five thermal profiles, sensitivity surfaces, one canonical SHA-256 digest, tamper detection, `#ff=` share links, and export buttons close the audit story. |

## Inspiration

Kitchen advice often collapses complex physics into rigid rules: hotter is better, hydration is a single number, extraction has one correct answer. FlavorForge was inspired by the bench notebook a culinary engineer might want instead: interactive enough for exploration, explicit about assumptions, printable for the counter, and careful about what the models cannot know.

## What it does

FlavorForge combines six linked notebook surfaces and a Process Lab:

- Arrhenius Maillard browning with surface temperature, activation energy, hydration onset, Q10, and half-life readouts.
- Exact staged browning schedules with editable JSON and presets such as `Steady surface` and `Warm then hot`.
- Hydration-shifted starch gelatinization curves for tapioca, wheat, potato, and rice.
- Yeast fermentation rate, doubling-time, and logistic dough-expansion teaching models.
- Espresso solubles extraction with a bisection grind solver and reachable-range feedback.
- A printable bench formula sheet that scales baker percentages and counts starter flour and water.
- Portable recipe JSON with validation, stable key order, formula-safe CSV, and a deterministic SHA-256 checksum.
- A Process Lab comparing five staged thermal profiles, starch sensitivity, espresso response, audited exports, bookmark restore, tamper detection, and in-page self-tests.
- A one-click aroma-pairing judge demo that scores a coriander seed and orange zest pairing, tests lemon zest as a substitute, displays the shared weighted compounds, and states the food-use boundary.

The models are teaching approximations. They do not assess allergens, dietary restrictions, or food safety, and they do not predict a particular oven, dough culture, ingredient, or espresso machine.

## How we built it

The project is dependency-free HTML, CSS, SVG, and JavaScript. `kinetics.js` contains pure UMD mathematical and recipe-validation APIs. `process-lab.js` layers on profile comparison, sensitivity surfaces, canonical export serialization, SHA-256, strict bookmark coding, and self-tests. `app.js` wires the real browser controls, charts, print card, import and export flows, keyboard shortcuts, themes, pinned references, and clipboard fallbacks. There is no bundler, framework, server, or runtime network dependency.

## Challenges

Numerical honesty was the central challenge. Tiny first-order conversions, exponent underflow, endpoint interpolation, fractional slider imports, and unreachable espresso targets all needed exact or fail-closed behavior. Export trust was the second challenge: JSON, CSV, Markdown, the visible digest, and the page fingerprint must agree, while malformed shares, prototype-pollution keys, oversized input, formula injection, and tampering must be rejected.

The interface also had to stay usable without hiding the science. Linked controls, roving tabs, optional shortcuts, table disclosures for charts, print styles, reduced-motion handling, and explicit modeling caveats keep the dense material approachable.

## Accomplishments

- The application runs offline from a static `index.html` with a restrictive content security policy.
- Recipe JSON is portable, bounded, validated, checksummed, and resilient to failed imports.
- The Process Lab uses one canonical digest across the page, JSON, CSV provenance, and Markdown footer.
- The espresso solver states its reachable interval instead of inventing impossible grind settings.
- The UI test harness executes the real scripts against DOM events, fixed time, blocked storage cases, and Blob downloads.
- The documentation names model limits and food-safety boundaries instead of overclaiming.

## What we learned

Small scientific interfaces become credible when every magical number has a visible assumption and every export has a verification path. We also learned that offline-first design is not a limitation here: it makes the notebook easier to inspect, easier to test, and safer to use beside a real bench.

## What's next

Next steps include ingredient-specific parameter libraries with citations, heat-transfer-aware schedules, user-defined thermal profiles, unit-aware print layouts, side-by-side saved experiments, and optional browser-file persistence for a notebook library.

## Assistance disclosure

Generative coding tools helped draft portions of the implementation, tests, and documentation. The maintainer directed the work, inspected the result, and remains responsible for the final submission.

## Local verification

```sh
node --test
```

`node --test` is the exact repository verification command. There is no `package.json` dependency install step because the project has no runtime or test dependencies.

## Built with

JavaScript, HTML, CSS, SVG, Node.js built-in test runner.
