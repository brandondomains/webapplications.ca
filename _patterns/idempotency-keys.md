---
title: Idempotency keys
category: API Pattern
read_time: 5 min read
summary: Safely retrying state-changing HTTP POST requests without creating duplicate charges, orders, or database records.
tags:
  - Idempotency
  - API Design
  - Payments
  - Retries
  - Distributed Systems
---

## The Problem

Network timeouts are ambiguous. When a client sends `POST /v1/payments` and the connection drops before receiving a response, the client cannot tell whether:

1. The request never reached the server, or
2. The server processed the payment and crashed while sending the `201 Created` response.

If the client retries blindly, the user is charged twice.

## How the Pattern Works

The client generates a unique v4 UUID (or ULID) per logical operation and sends it in an `Idempotency-Key` request header:

```http
POST /v1/payments HTTP/1.1
Content-Type: application/json
Idempotency-Key: 0194b7e2-9c41-7a80-b312-4f9e2c1088a1

{
  "amount_cents": 4500,
  "currency": "CAD"
}
```

### Server Execution Lifecycle

1. **Acquire Lock:** Check an atomic store (Redis or a unique constraint in PostgreSQL) for `(tenant_id, idempotency_key)`.
2. **In-Flight Collision:** If a request with the same key is currently executing, return `409 Conflict` or `425 Too Early` with a `Retry-After` header.
3. **Payload Fingerprint Check:** Hash the canonical request body. If the client reuses an existing key with a *different* payload, reject immediately with `422 Unprocessable Entity`.
4. **Commit & Cache Response:** Store the final HTTP status code and serialized response body alongside the key for 24–72 hours.
5. **Replay on Retry:** Any subsequent request with the same key bypasses business logic and replays the exact stored status and body.

## When It Breaks

- **Non-atomic storage:** Checking for the key in application memory before inserting into the database creates a race condition under concurrent retries. Always rely on `INSERT ... ON CONFLICT` or atomic `SET NX`.
- **Unbounded retention:** Storing idempotency records forever bloats primary indexes. Expire keys after 24–72 hours and document the retention window in your API specification.
