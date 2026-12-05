---
title: Frontend Developer
domain: frontenddeveloper.ca
category: Role Hub
read_time: 6 min read
summary: Engineering reliable browser applications—balancing rendering models, client-server state boundaries, caching, and runtime performance.
tags:
  - Frontend Architecture
  - Rendering Models
  - State Management
  - Core Web Vitals
  - Accessibility
---

## What the Role Owns

Modern frontend engineering extends far beyond translating mockups into markup. A frontend developer owns the **distributed client tier** of a web application: how code is bundled and delivered, where data is cached, how asynchronous state transitions are represented in the UI, and how the application behaves under degraded network or device conditions.

## Core Architectural Boundaries

### 1. Rendering & Hydration Strategy
Choosing how HTML is produced and made interactive determines both initial load speed and ongoing server cost:

- **Static / Pre-rendered (SSG):** Best for documentation, marketing pages, and reference hubs where content changes on deploy.
- **Server-Side Rendering (SSR) with Streaming:** Ideal for personalized dashboards and dynamic feeds requiring fresh data on first paint.
- **Client-Side Rendering (SPA):** Appropriate for high-frequency interactive workspaces (editors, canvases, telemetry tools) behind authentication.

### 2. Server State vs. Client State
Most frontend complexity stems from mixing remote cache data with local UI state:

- **Server State** (user profiles, paginated lists, permissions) belongs in a dedicated cache layer with stale-while-revalidate semantics, request deduplication, and explicit invalidation keys.
- **Client State** (active modal, form draft, panel collapse) belongs in local component state or URL query parameters so views remain shareable and back-button friendly.

### 3. Network Resilience & Error Boundaries
Every network call can time out, return a `429` or `503`, or arrive out of order. Resilient frontends isolate failures using granular error boundaries, abort stale in-flight requests via `AbortController`, and surface actionable recovery states instead of blank screens.

## Essential Standards & Checklists

1. **Keyboard & Screen Reader Parity:** Every interactive control is reachable via `Tab`, operable via `Enter`/`Space`, and announces state changes with semantic HTML before reaching for ARIA attributes.
2. **Enforced Performance Budgets:** JavaScript payload sizes and Core Web Vitals (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`) are measured in CI on every pull request.
3. **Strict API Contracts:** Generated TypeScript types derived directly from OpenAPI or GraphQL schemas eliminate silent runtime shape mismatches.

## Recommended Reading

- [Authentication models that don’t surprise you](/guides/auth-models/)
- [Caching is an architecture decision](/guides/caching-architecture/)
- [Performance budgets](/patterns/performance-budgets/)
