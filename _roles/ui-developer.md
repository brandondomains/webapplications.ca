---
title: UI Developer
domain: uideveloper.ca
category: Role Hub
read_time: 6 min read
summary: Designing and governing component systems, semantic design tokens, accessibility primitives, and cross-product visual consistency.
tags:
  - Design Systems
  - Design Tokens
  - Component APIs
  - WCAG Accessibility
  - CSS Architecture
---

## What the Role Owns

A UI developer treats the user interface as a **versioned software system**. Rather than styling pages one by one, UI developers build the primitives, token pipelines, layout rules, and accessibility guarantees that allow product teams to ship cohesive interfaces rapidly without accumulating CSS debt.

## Core Architectural Pillars

### 1. Three-Tier Design Token Architecture
Hardcoded hex values and pixel spacing make theming and dark mode brittle. Mature UI systems separate tokens into three strict layers:

| Layer | Purpose | Example |
| :--- | :--- | :--- |
| **Primitive Tokens** | Raw palette and scale values | `--blue-600: #2563eb`, `--space-4: 16px` |
| **Semantic Tokens** | Intent-based aliases that adapt per theme | `--bg-surface`, `--text-muted`, `--border-subtle` |
| **Component Tokens** | Scoped overrides for specific primitives | `--btn-primary-bg`, `--input-focus-ring` |

### 2. Composable Component APIs
Well-designed UI components favor **composition over configuration**. Instead of a `<Card>` component with 25 boolean props (`hasHeader`, `showFooterBorder`, `compactTitle`), expose sub-components (`Card.Header`, `Card.Body`, `Card.Footer`) that compose predictably and inherit spacing rules from CSS layout primitives.

### 3. Accessibility as a Built-In Guarantee
Accessibility cannot be bolted on during QA. UI primitives encapsulate complex WAI-ARIA patterns—focus traps in dialogs, roving `tabindex` in toolbars, `aria-expanded` triggers, and high-contrast focus rings—so product engineers get compliant behavior by default.

## Recommended Reading

- [Design systems as governance, not decoration](/guides/design-systems-governance/)
- [Frontend Developer Role Hub](/roles/frontend-developer/)
- [Performance budgets](/patterns/performance-budgets/)
