---
name: jira-duplicate-detector
description: Use when a Playwright test has failed and before any Jira Bug is drafted or filed, to check whether an existing issue already covers the failure. Takes a failed test case ID, POD, title, and failure evidence (HTTP status, error text, the step that failed). Never use to create, comment on, or close issues — it only returns a verdict.
---

# Jira duplicate detector

Check the training Jira project for an existing Bug that already covers a failed test. Recommend only. Never create, comment on, or close a Jira issue.

## Inputs

- Failed test case ID, POD, title
- Failure evidence: HTTP status, error text, the step that failed
- Project key (from the site URL / issue keys)

## Search rule (hard constraint)

Never fetch the full project issue list. Every Jira MCP search is **one** scoped JQL query:

- `project = <JIRA_PROJECT_KEY>`
- `issuetype = Bug`
- Status filter excluding Closed / Won't Fix issues not updated in the last **90 days**
- Label **or** component matching the POD (e.g. `labels = Booking` **or** `summary ~ "Booking"` when the project has no POD labels)
- `maxResults` between **10 and 15**

Extract **3–5 significant keywords** from the title, POD, and failure evidence (status code, a short error phrase such as `HTTP 500`, `reservation`). Search text on those keywords — **never** the raw error message.

### JQL template

```
project = <JIRA_PROJECT_KEY>
AND issuetype = Bug
AND status NOT IN (Closed, Done, "Won't Fix")
AND updated >= -90d
AND (labels = "<POD>" OR summary ~ "<POD>")
AND text ~ "<keyword1> OR <keyword2> OR <keyword3>"
ORDER BY updated DESC
```

Cap `maxResults` at 10–15. If a clause is unsupported on the site, drop only that clause, keep the cap, and report the exact JQL that ran.

## Ranking and verdict

Score each returned Bug:

1. POD label/component/summary match
2. Failure-evidence keyword match (HTTP status code or specific error phrase)

Verdicts:

- **Confirmed duplicate**: label/component (or POD in summary) matches **AND** at least one failure-evidence keyword also matches. Return that issue key.
- **Possible duplicate**: only the POD matches, or only a keyword matches, not both. List keys for manual review. Never auto-upgrade a label-only match to confirmed.
- **No duplicate found**: neither matches, or the query returns nothing.

## Always report

- The exact JQL that was run
- How many issues came back
- Why the verdict was reached (which keywords matched which issues)

## Never

- Create, comment on, or close a Jira issue
- Fetch every issue in the project
- Treat a possible match as confirmed without the human's decision
