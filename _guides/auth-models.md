---
title: Authentication models that don’t surprise you
category: Security Guide
read_time: 7 min read
summary: Choosing between server-side sessions, HttpOnly cookies, JWT bearer tokens, and the Backend-for-Frontend (BFF) pattern without exposing tokens to XSS.
tags:
  - Authentication
  - Sessions & Cookies
  - JWT
  - OAuth 2.1
  - Security
---

## The Core Trade-Off

Every web authentication design balances two competing pressures: **immediate revocation** (stateful control on the server) and **stateless horizontal verification** (self-contained cryptographic claims). Choosing the wrong default creates subtle security holes or operational headaches.

## 1. Server-Side Sessions with HttpOnly Cookies (The Default)

For first-party web applications served under a shared root domain, stateful server sessions backed by Redis or a primary database remain the safest, simplest default.

- **Transport:** Store an opaque, high-entropy session ID in a cookie configured with `HttpOnly`, `Secure`, `SameSite=Lax`, and `__Host-` prefixing.
- **XSS Protection:** Because `HttpOnly` cookies cannot be read by `document.cookie`, a cross-site scripting vulnerability cannot exfiltrate the user's long-lived credential.
- **Instant Revocation:** Logging out a compromised account or revoking admin privileges takes effect on the very next request.

## 2. Stateless JWT Bearer Tokens

JSON Web Tokens (`JWT`) are signed payloads verified without a database lookup. They shine in **service-to-service communication** and short-lived authorization grants, but carry sharp edges in browsers:

- **Storage Hazard:** Storing JWTs in `localStorage` or `sessionStorage` exposes them to any third-party script running on the page.
- **Revocation Lag:** A 15-minute access token remains valid until expiry even if the user's account is disabled, unless you introduce a token blocklist—which reintroduces server state.

## 3. The Backend-for-Frontend (BFF) Pattern

When your SPA consumes third-party OAuth 2.1 APIs or microservices that require bearer tokens, place a lightweight **BFF proxy** on the same origin as the frontend:

1. The browser authenticates with the BFF using a `SameSite=Lax; HttpOnly` session cookie.
2. The BFF stores the OAuth access and refresh tokens securely on the server side.
3. On each API request, the BFF attaches the `Authorization: Bearer <token>` header upstream and handles silent token refresh transparently.

## Decision Matrix

| Scenario | Recommended Model | Why |
| :--- | :--- | :--- |
| Standard SaaS / web app | Stateful session + `HttpOnly` cookie | Immune to token theft via `localStorage`; instant logout |
| SPA + OAuth / microservices | BFF proxy + `HttpOnly` cookie | Keeps OAuth refresh tokens out of browser memory |
| Mobile app / CLI / third-party API | OAuth 2.1 + PKCE + short-lived JWT | Non-browser clients lack cookie jars; PKCE secures public clients |
