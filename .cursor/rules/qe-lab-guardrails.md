---
description: QE lab guardrails for every Agent request
alwaysApply: true
---

# QE lab guardrails

1. `server/` and `public/` are the app under test. Never edit them to make
   a test pass -- a failing test means diagnose first (see Section 4/6).
2. `test_cases.xlsx` is the only source of test scenarios. Never invent,
   extend, or "helpfully" add a third test case.
3. Test data lives in JSON fixtures under `tests/test-data/`, never
   hardcoded inline in a spec. No real guest data, secrets, or tokens
   anywhere in the repo.
4. Never create, comment on, or close a Jira issue without showing the
   exact draft first and waiting for explicit approval.
5. Keep diffs small and scoped to one concern. Explain every changed
   file. Ask before adding a new dependency to package.json.
