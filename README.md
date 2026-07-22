# Kata Template (SAPUI5 / TypeScript)

A reusable starting point for TDD katas, using the official SAPUI5 TypeScript
tooling (ui5-tooling-transpile, QUnit, ui5-test-runner), same stack as classic SAPUI5 projects.

## Setup (once per clone)

```bash
npm install
```

## Before you start
1. Write the kata's test list (simple cases → complex cases)
2. One test at a time, Red-Green-Refactor cycle
3. Rotate driver/navigator every X minutes
4. Don't write any UI code until the algorithm is green

## Running the tests: two terminals required

**Terminal 1 — leave running:**
```bash
npm start
```
Wait until it confirms the server is listening on port 8080.

**Terminal 2 — once Terminal 1 is up:**
```bash
npm run test-runner
```

## Corporate network note

If `npm run test-runner` fails with a certificate error
(`unable to get local issuer certificate`), run this once per terminal
session before the command:
```bash
export NODE_TLS_REJECT_UNAUTHORIZED=0
```

## Starting a new kata
Replace the content of `webapp/util/Solution.ts` and
`webapp/test/unit/Solution.qunit.ts` with the new kata's starting point
and first test. Everything else (aliases, loader config, two-terminal
setup) stays as-is.