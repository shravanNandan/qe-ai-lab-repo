---
name: playwright-test-generator
description: Generates a Playwright TypeScript spec under tests/ plus a companion JSON fixture under tests/test-data/ from one manual test case row (ID, POD, title, preconditions, test data, steps, expected result) from test_cases.xlsx. Use when given a manual test case row from test_cases.xlsx, or when asked to generate Playwright tests for TC-001 or TC-002. Never hardcode test data inline. Never invent a locator that isn't backed by a real data-testid.
---

# Playwright test generator

Turn **one** manual test case row into a Playwright spec and a companion JSON fixture. Capture the **conventions** below, not any fictitious catalog domain from `reference/`.

## When to use

A manual test case row (ID, POD, title, preconditions, test data, steps, expected result) from `test_cases.xlsx`.

## Hard rules

- Never hardcode test data inline, and never invent a locator that isn't backed by a real `data-testid`.
- Do not invent, extend, or add a third test case. Implement only the given row.
- Do not edit `server/` or `public/` to make a test pass.
- Do not copy `reference/sample.spec.ts` locators (`keyword-input`, `category-select`, `/sample-catalog.html`). Those illustrate shape only.

## Output files

| File | Role |
|---|---|
| `tests/<ID>-<short-name>.spec.ts` | Playwright TypeScript spec |
| `tests/test-data/<ID>.json` | Every value from "Test Data" and "Expected Result" |

`<ID>` is the Test Case ID (for example `TC-001`).

## Conventions (from `reference/`)

1. **Locate by stable `data-testid`.** Use `page.getByTestId('...')`. Only use an accessible-name/role locator when a step explicitly asks for it (for example TC-001's initial version uses the search button name `Search hotels`, not `data-testid="search-submit"`). Never invent a locator.
2. **Test data lives in the companion JSON.** The spec only reads values from that file (`path`, `data.*`, `expected.*`). No string literals for destinations, dates, guest fields, property names, or expected text in the spec.
3. **One assertion per "Expected Result" field.** Split the Expected Result into the distinct claims a reviewer would check. Each claim is one `expect(...)`. Map them under `expected` in the JSON so spec ↔ test case is traceable.

## Discover locators

Before writing a locator, grep `public/` for `data-testid` (static HTML and strings built in `public/*.js`). Use only values that exist. Dynamic ids (for example `select-room-${room.id}`) are valid only when the room id comes from the fixture.

If a needed control has no `data-testid`, stop and report it. Do not invent a test id and do not fall back to role/text locators.

## JSON shape

```json
{
  "testCaseId": "TC-00X",
  "path": "/",
  "data": {},
  "expected": {}
}
```

- `path` — starting URL path (`baseURL` is `http://localhost:3000`).
- `data` — every input from the Test Data column (and any step values).
- `expected` — one key per Expected Result claim.

## Spec shape

```typescript
import { test, expect } from '@playwright/test';
import tc from './test-data/<ID>.json';

test('<ID> - <title from the row>', async ({ page }) => {
  await page.goto(tc.path);
  // steps: getByTestId + values from tc.data only
  // assertions: one expect per tc.expected field
});
```

The import path is `./test-data/<ID>.json` because the spec lives in `tests/`. Filename is `tests/<ID>-<short-name>.spec.ts`.

## Workflow

1. Read the given row from `test_cases.xlsx` (do not invent fields).
2. Collect real `data-testid` values from `public/`.
3. Write `tests/test-data/<ID>.json`.
4. Write `tests/<ID>.spec.ts` following the conventions.
5. Do not add dependencies to `package.json`.
