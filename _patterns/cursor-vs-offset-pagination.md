---
title: "Pagination: cursor vs. offset"
category: API Pattern
read_time: 5 min read
summary: Why SQL OFFSET degrades on large tables and drifts under concurrent inserts, and how opaque keyset cursors solve both.
tags:
  - Pagination
  - SQL & Databases
  - API Design
  - Performance
---

## Why Offset Pagination Breaks at Scale

Offset pagination (`GET /items?limit=20&offset=10000`) maps directly to `LIMIT 20 OFFSET 10000`. It has two structural flaws:

1. **$O(N)$ Database Scan Cost:** Even with an index on the sort column, the database engine must walk and discard the first 10,000 index entries before returning row 10,001. Deep pages become progressively slower.
2. **Row Drift Under Concurrent Writes:** If a new item is inserted at the top of the feed while a user is reading page 1, every subsequent row shifts down by one. When the user requests page 2, the last item from page 1 appears again as the first item of page 2.

## Keyset (Cursor) Pagination

Cursor pagination uses the sort values of the last seen record as an opaque pointer to fetch the next slice directly via an index seek:

```sql
SELECT id, created_at, title
FROM guides
WHERE (created_at, id) < ('2026-11-18T14:30:00Z', 'guide_892')
ORDER BY created_at DESC, id DESC
LIMIT 21;
```

Fetching `limit + 1` rows lets the API determine `has_more` without running an expensive `SELECT COUNT(*)`.

### API Response Shape

Encode the tuple `(created_at, id)` as an opaque Base64URL string so clients treat it as an implementation detail rather than constructing queries manually:

```json
{
  "data": [
    { "id": "guide_891", "title": "Caching is an architecture decision" }
  ],
  "pagination": {
    "next_cursor": "eyJjcmVhdGVkX2F0IjoiMjAyNi0xMS0xOFQxNDozMDowMFoiLCJpZCI6Imd1aWRlXzg5MSJ9",
    "has_more": true
  }
}
```

## When Offset Still Makes Sense

- Small, bounded administrative tables (`< 10,000` rows) where jumping directly to "Page 14 of 22" is a strict UX requirement.
- Static analytical snapshots that do not receive concurrent inserts.
