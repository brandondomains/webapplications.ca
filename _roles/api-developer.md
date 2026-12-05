---
title: API Developer
domain: apideveloper.ca
category: Role Hub
read_time: 6 min read
summary: Designing durable service contracts, authentication boundaries, backward-compatible schemas, and observable backend interfaces.
tags:
  - API Design
  - REST & OpenAPI
  - Idempotency
  - Rate Limiting
  - Observability
---

## What the Role Owns

An API developer designs the **long-lived contracts** through which web clients, mobile apps, and external partners interact with business logic. UI layouts change every quarter; a public or internal API contract often lives for years.

## Core Architectural Principles

### 1. Explicit, Schema-First Contracts
Define request payloads, response envelopes, pagination cursors, and error codes in machine-readable OpenAPI 3.1 or GraphQL schemas before writing handlers. Schema-first workflows unlock automated mock servers, contract testing, and type-safe client SDK generation.

### 2. Predictable Error Envelopes
Clients should never have to parse human-readable error strings to decide how to recover. Standardize on **RFC 9457 Problem Details** (`application/problem+json`) with stable machine-readable error codes:

```json
{
  "type": "https://webapplications.ca/errors/rate-limit-exceeded",
  "title": "Rate limit exceeded",
  "status": 429,
  "detail": "Quota of 120 requests per minute exceeded for this API key.",
  "retry_after_seconds": 18
}
```

### 3. Safe Mutations & Backward Compatibility
- **Additive Evolution:** Add optional fields rather than renaming or removing existing ones. Use explicit deprecation headers (`Deprecation`, `Sunset`) before retiring endpoints.
- **Idempotent Writes:** Require an `Idempotency-Key` header on state-changing `POST` endpoints so network retries never create duplicate records.
- **Cursor Pagination:** Use opaque keyset cursors for feeds and large collections instead of `OFFSET`.

## Recommended Reading

- [Authentication models that don’t surprise you](/guides/auth-models/)
- [Idempotency keys](/patterns/idempotency-keys/)
- [Pagination: cursor vs. offset](/patterns/cursor-vs-offset-pagination/)
