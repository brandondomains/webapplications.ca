---
title: Design systems as governance, not decoration
category: UI Engineering Guide
read_time: 6 min read
summary: Scaling a component library across multiple teams using semantic token contracts, clear ownership models, and lightweight RFCs.
tags:
  - Design Systems
  - Governance
  - Design Tokens
  - Component Architecture
  - UI Engineering
---

## Why Component Libraries Stall

Most internal design systems start strong with buttons and inputs, then stall six months later. Teams fork components, override styles with `!important`, and stop upgrading because breaking changes arrive without migration paths. The root cause is rarely visual design—it is missing **governance and contract boundaries**.

## Three Rules for Durable UI Systems

### 1. Keep Domain Logic Out of Core Primitives
A core design system package should contain **domain-agnostic primitives** (`Button`, `Dialog`, `DataTable`, `Badge`, `Stack`)—never business-specific widgets (`InvoiceStatusBanner`, `UserBillingCard`). Business widgets belong in a separate application-level composition layer built on top of core primitives.

### 2. Version Tokens and Components Semantically
Treat visual changes with the same rigor as API changes:

- **Patch (`1.0.x`):** Accessibility fixes, focus ring contrast adjustments, internal refactors with identical layout geometry.
- **Minor (`1.x.0`):** New components, new optional variants, additive semantic tokens.
- **Major (`x.0.0`):** Removed props, changed DOM structure, or spacing/typography shifts that alter layout flow. Always ship automated codemods alongside major releases.

### 3. Lightweight Contribution RFCs
Before building a new shared component, require a one-page RFC answering three questions:

1. Which **three distinct product screens** need this pattern right now?
2. Why can’t existing primitives compose to solve it?
3. What are the keyboard navigation, focus management, and responsive rules?

If fewer than three use cases exist, build it locally in the feature repository first and promote it once the API proves itself in production.
