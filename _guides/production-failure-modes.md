---
title: How web apps fail in production (and why)
category: Systems Guide
read_time: 8 min read
summary: A practical taxonomy of production web application incidents—from unbounded retry storms to client-server state skew—and how to prevent them.
tags:
  - Production Systems
  - Reliability
  - Observability
  - Architecture
  - Failure Modes
---

## Why Local Works and Production Breaks

Web applications rarely fail because a sorting algorithm is slow. They fail at the **seams between layers**: browser to CDN, CDN to API gateway, API worker to database pool, and asynchronous background jobs.

## Five Recurring Failure Modes

### 1. Unbounded Retry Storms
When an upstream service slows down, automatic retries without exponential backoff and jitter multiply incoming traffic by 5× to 10×, turning a brief latency spike into a prolonged outage.

- **Fix:** Enforce bounded retries (maximum 2–3 attempts) with exponential backoff + full jitter, and pair all retried mutations with [idempotency keys](/patterns/idempotency-keys/).

### 2. Client-Server State Skew During Deploys
During a rolling deployment, users with an open browser tab run `v1.4` frontend JavaScript against a `v1.5` backend API—or lazy-loaded chunks from `v1.4` disappear from the CDN after `v1.5` overwrites assets.

- **Fix:** Retain previous hashed static assets on the CDN for at least 7 days after deploy, and detect `ChunkLoadError` events to trigger a graceful reload prompt.

### 3. Waterfall Network Requests
Rendering a shell, fetching user permissions, then fetching workspace metadata, and finally fetching list items in four sequential round trips adds 600–1,200 ms of idle waiting on mobile networks.

- **Fix:** Co-locate initial route data requirements on the server or fetch independent queries in parallel (`Promise.all`).

### 4. Unindexed Offset Pagination
As tables grow past 500,000 rows, `SELECT ... OFFSET 250000 LIMIT 25` forces the database to scan and discard quarter-million rows per page view.

- **Fix:** Switch feeds and infinite lists to [cursor-based pagination](/patterns/cursor-vs-offset-pagination/).

### 5. Missing End-to-End Trace Correlation
When a user reports "saving failed," looking through disconnected browser console logs, reverse-proxy access logs, and database slow-query logs wastes hours.

- **Fix:** Propagate a W3C `traceparent` header from the initial frontend fetch through every downstream service and include the `trace_id` in user-facing error responses.
