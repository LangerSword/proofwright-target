# Proofwright target testbed

A small, deterministic TypeScript library used as the mutation-testing target for Proofwright. It has 147 pure-function modules across 14 categories (validators, formatters, pricing/rounding, date helpers, parsers, string utilities, collections, math, …) and a Vitest suite (163 tests) that intentionally leaves a substantial portion of the library uncovered: 53.4% line coverage, which yields 367 uncovered units (284 with at least one mutable site).

- No network, timers, randomness or clock reads: every function is deterministic.
- `npm test` runs the unit suite.
- `npm run coverage` runs Vitest with the V8 coverage provider and writes:
  - `coverage/coverage-final.json` (Istanbul-format statement map — input for Proofwright's queue reader)
  - `coverage/lcov.info` (LCOV fallback)
  - a text summary
- `npm run typecheck` runs `tsc --noEmit`.

`coverage/` is gitignored; the frozen copy used by the Proofwright core tests lives at `../lab/nightproof-core/fixtures/coverage-final.json`.

## Layout

```
src/validators/   port, email, password, card, ipv4
src/formatters/   currency, bytes, duration, phone, truncate
src/pricing/      round, tax, discount, prorate, shipping
src/dates/        leap, weekday, addDays, age
src/parsers/      semver, query, csv
src/strings/      slug, words, mask
test/             Vitest suites (partial coverage by design)
```

The test suite is deliberately incomplete: some exported functions are untested, so the coverage queue has many uncovered units and most modules contain at least one gap. Candidate tests written by Proofwright's Author are staged into `.nightproof-demo/` by the core demo (gitignored) and removed afterwards.
