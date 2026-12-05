---
title: Caching is an architecture decision
category: Performance Guide
read_time: 9 min read
summary: Designing multi-layer HTTP caching across browsers, CDNs, and application servers using Cache-Control, ETags, and stale-while-revalidate.
tags:
  - Caching
  - HTTP Headers
  - CDN
  - Performance
  - Invalidation
---

## Why Caching Fails in Practice

Adding a cache layer without an explicit **invalidation and freshness model** turns deterministic bugs into intermittent data corruption. Effective caching treats HTTP headers as part of your application architecture rather than an infrastructure afterthought.

## The Three Cache Layers

### 1. Immutable Content-Hashed Assets
JavaScript bundles, compiled CSS, and versioned fonts should include a content hash in their filename (e.g., `app.8f3c2a.js`) and serve:

```http
Cache-Control: public, max-age=31536000, immutable
```

Because the URL changes whenever file bytes change, browsers and CDNs can cache the asset for a full year with zero revalidation overhead.

### 2. Conditional Revalidation with ETags
For mutable JSON responses or HTML documents that must reflect updates immediately, pair `no-cache` with a strong or weak `ETag`:

```http
Cache-Control: no-cache
ETag: "v4-92b1a0"
```

Note that `no-cache` does **not** mean "do not store." It instructs the browser to store the response, send `If-None-Match: "v4-92b1a0"` on the next request, and accept a lightweight `304 Not Modified` if nothing changed.

### 3. Stale-While-Revalidate at the CDN Edge
For high-traffic read endpoints where 30 seconds of staleness is acceptable (catalogs, public guides, leaderboards), `stale-while-revalidate` decouples user latency from origin computation:

```http
Cache-Control: public, s-maxage=60, stale-while-revalidate=300
```

The CDN serves cached responses instantly for 60 seconds. Between seconds 61 and 360, it still serves the cached copy immediately while fetching a fresh version asynchronously in the background.

## Preventing Cache Stampedes

When a popular cache key expires simultaneously under heavy load, hundreds of concurrent requests can hit the origin database at once. Mitigate stampedes using:

- **Request Coalescing (Singleflight):** Collapse identical concurrent origin fetches into a single upstream query.
- **TTL Jitter:** Add a random `±10%` offset to expiration times so keys created together do not expire together.
