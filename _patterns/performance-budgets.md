---
title: Performance budgets
category: Frontend Pattern
read_time: 5 min read
summary: Enforcing hard quantitative limits on JavaScript bundles, Core Web Vitals, and network requests in continuous integration.
tags:
  - Performance Budgets
  - Core Web Vitals
  - CI/CD
  - Frontend Engineering
---

## Making Performance a Constraint

Performance rarely degrades from a single catastrophic commit; it erodes 15 KB at a time as new dependencies and tracking scripts accumulate. A **performance budget** turns speed from an aspirational goal into an automated CI gate.

## Recommended Baseline Budgets

| Metric | Target Budget | Why It Matters |
| :--- | :--- | :--- |
| **Initial JS (compressed)** | `< 120 KB` | Keeps parse/compile time under 150 ms on mid-tier mobile CPUs |
| **Initial CSS (compressed)** | `< 35 KB` | Prevents render-blocking stylesheet stalls |
| **LCP (Largest Contentful Paint)** | `< 2.5 s` | Measures perceived load completion of primary content |
| **INP (Interaction to Next Paint)** | `< 200 ms` | Ensures clicks and typing feel immediate |
| **CLS (Cumulative Layout Shift)** | `< 0.05` | Eliminates accidental clicks from shifting banners or images |

## Enforcing Budgets in CI

Pair bundle size checks (such as `size-limit` or `bundlesize`) with synthetic Lighthouse CI assertions on every pull request:

```json
[
  {
    "path": "dist/assets/index-*.js",
    "limit": "120 kB"
  },
  {
    "path": "dist/assets/index-*.css",
    "limit": "35 kB"
  }
]
```

## When a Budget Is Exceeded

Teams have three disciplined options when a pull request breaches a budget:

1. **Optimize:** Code-split the new feature behind a dynamic `import()` route boundary.
2. **Swap:** Replace a heavy utility library with native browser APIs (`Intl.DateTimeFormat`, `fetch`, `URLSearchParams`).
3. **Trade Off:** Remove an equivalent amount of unused code before merging.
