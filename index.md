---
title: Home
---

<div class="hero">
  <div class="container">
    <div class="heroGrid">
      <div class="card heroCard reveal">
        <div class="kicker">
          <span class="dot" aria-hidden="true"></span>
          Architectural clarity for modern web applications
        </div>

        <h1>Understand the systems behind reliable web applications.</h1>
        <p class="lead">
          WebApplications.ca is a structured engineering reference covering frontend architecture, UI systems, and API design. Built for developers and technical leads who value durable patterns over framework churn.
        </p>

        <div class="heroActions">
          <a class="btn primary" href="#paths">{% include icons.html name="down" %} Explore learning paths</a>
          <a class="btn" href="#guides">{% include icons.html name="book" %} Read featured guides</a>
          <span class="pill">9 reference pages live</span>
        </div>

        <div class="search" id="searchArea">
          <div class="searchbar" role="search">
            {% include icons.html name="search" %}
            <input id="searchInput" type="search" placeholder="Filter cards by topic: auth, caching, tokens, idempotency, cursor…" aria-label="Filter topics on page">
            <button class="clearBtn" id="clearSearchBtn" type="button" hidden>Clear</button>
          </div>
          <div class="quickFilters" aria-label="Quick topic filters">
            <span class="filterLabel">Quick filter:</span>
            <button class="chip filterChip" type="button" data-filter="auth">Auth</button>
            <button class="chip filterChip" type="button" data-filter="caching">Caching</button>
            <button class="chip filterChip" type="button" data-filter="tokens">Design Tokens</button>
            <button class="chip filterChip" type="button" data-filter="api">API Design</button>
            <button class="chip filterChip" type="button" data-filter="performance">Performance</button>
          </div>
        </div>
      </div>

      <aside class="card sideCard reveal" aria-label="Start here">
        <div class="sideTitle">
          <strong>Start here</strong>
          <span class="pill">Essential reads</span>
        </div>

        <div class="miniList">
          <a class="miniItem" href="{{ '/guides/production-failure-modes/' | relative_url }}" data-title="How web apps fail in production" data-tags="architecture constraints tradeoffs systems production failure observability">
            <div class="meta">Guide • 8 min read</div>
            <div class="title">How web apps fail in production (and why)</div>
            <div class="desc">A map of real bottlenecks: state drift, cache stampedes, auth edge cases, and missing traces.</div>
          </a>

          <a class="miniItem" href="{{ '/guides/auth-models/' | relative_url }}" data-title="Authentication models that don't surprise you" data-tags="auth session cookies jwt oauth security">
            <div class="meta">Guide • 7 min read</div>
            <div class="title">Session vs. token authentication</div>
            <div class="desc">When HttpOnly cookies are the safest default, and where bearer tokens belong.</div>
          </a>

          <a class="miniItem" href="{{ '/roles/ui-developer/' | relative_url }}" data-title="UI developer as a systems role" data-tags="frontend ui developer design systems accessibility tokens">
            <div class="meta">Role Hub • uideveloper.ca</div>
            <div class="title">UI developer as a systems role</div>
            <div class="desc">Why UI engineering is architecture: component APIs, tokens, accessibility, and governance.</div>
          </a>
        </div>
      </aside>
    </div>
  </div>
</div>

<section id="paths">
  <div class="container">
    <div class="sectionHead">
      <div>
        <h2>Learning paths</h2>
        <p>Three structured tracks connecting role responsibilities, architectural guides, and narrow implementation patterns.</p>
      </div>
      <a class="btn" href="#about">How it’s structured {% include icons.html name="chevron" %}</a>
    </div>

    <div class="tiles">
      <a class="tile reveal" href="{{ '/roles/frontend-developer/' | relative_url }}" style="--glow: rgba(37,99,235,.42)" data-title="Modern frontend in practice" data-tags="frontend rendering state performance accessibility">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a1),var(--a3))"></span>Web foundations</span>
          <span class="pill">Track 01</span>
        </div>
        <h3>Modern frontend in practice</h3>
        <p>Rendering strategies, client vs. server state boundaries, Core Web Vitals budgets, and resilient UX.</p>
        <div class="links">
          <span class="chip">Rendering</span><span class="chip">State</span><span class="chip">a11y</span><span class="chip">Perf</span>
        </div>
      </a>

      <a class="tile reveal" href="{{ '/roles/api-developer/' | relative_url }}" style="--glow: rgba(124,58,237,.42)" data-title="APIs that stay sane at scale" data-tags="backend api rest graphql auth idempotency pagination">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a2),var(--a1))"></span>Backend &amp; APIs</span>
          <span class="pill">Track 02</span>
        </div>
        <h3>APIs that stay sane at scale</h3>
        <p>Contract versioning, session &amp; token auth, cursor pagination, idempotency keys, and predictable error envelopes.</p>
        <div class="links">
          <span class="chip">Contracts</span><span class="chip">Auth</span><span class="chip">Idempotency</span><span class="chip">Cursors</span>
        </div>
      </a>

      <a class="tile reveal" href="{{ '/roles/ui-developer/' | relative_url }}" style="--glow: rgba(6,182,212,.42)" data-title="Design systems without chaos" data-tags="ui engineering design systems tokens components accessibility">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a3),var(--a4))"></span>UI engineering</span>
          <span class="pill">Track 03</span>
        </div>
        <h3>Design systems without chaos</h3>
        <p>Semantic design tokens, accessible primitives, component composition APIs, and release governance.</p>
        <div class="links">
          <span class="chip">Tokens</span><span class="chip">Primitives</span><span class="chip">Governance</span><span class="chip">QA</span>
        </div>
      </a>
    </div>
  </div>
</section>

<section id="roles">
  <div class="container">
    <div class="sectionHead">
      <div>
        <h2>Role hubs</h2>
        <p>Discipline-focused hubs mapped directly to standalone role domains (<code>frontenddeveloper.ca</code>, <code>uideveloper.ca</code>, <code>apideveloper.ca</code>).</p>
      </div>
      <span class="pill">3 active hubs</span>
    </div>

    <div class="featured">
      <a class="featureCard reveal" href="{{ '/roles/frontend-developer/' | relative_url }}" data-title="Frontend Developer" data-tags="frontend developer ui performance accessibility state caching">
        <div class="featureTop">
          <span class="tag mono">frontenddeveloper.ca</span>
          <span class="pill">Role Hub {% include icons.html name="arrow-up-right" %}</span>
        </div>
        <h3>Frontend Developer</h3>
        <p>Application architecture in the browser: rendering boundaries, network caching, state management, and runtime performance.</p>
        <div class="meta">
          <span class="kpi">Core: HTML/CSS/TS</span>
          <span class="kpi">Focus: State &amp; Perf</span>
        </div>
      </a>

      <a class="featureCard reveal" href="{{ '/roles/ui-developer/' | relative_url }}" data-title="UI Developer" data-tags="ui developer design systems components css tokens accessibility">
        <div class="featureTop">
          <span class="tag mono">uideveloper.ca</span>
          <span class="pill">Role Hub {% include icons.html name="arrow-up-right" %}</span>
        </div>
        <h3>UI Developer</h3>
        <p>The bridge between design and engineering: multi-theme token pipelines, WCAG accessibility, and composable component APIs.</p>
        <div class="meta">
          <span class="kpi">Core: Tokens &amp; ARIA</span>
          <span class="kpi">Focus: Component Systems</span>
        </div>
      </a>

      <a class="featureCard reveal" href="{{ '/roles/api-developer/' | relative_url }}" data-title="API Developer" data-tags="api developer rest graphql auth versioning documentation idempotency">
        <div class="featureTop">
          <span class="tag mono">apideveloper.ca</span>
          <span class="pill">Role Hub {% include icons.html name="arrow-up-right" %}</span>
        </div>
        <h3>API Developer</h3>
        <p>Service contracts, authentication flows, backward-compatible evolution, rate limiting, and distributed observability.</p>
        <div class="meta">
          <span class="kpi">Core: HTTP &amp; Schemas</span>
          <span class="kpi">Focus: Reliability</span>
        </div>
      </a>
    </div>
  </div>
</section>

<section id="guides">
  <div class="container">
    <div class="sectionHead">
      <div>
        <h2>Featured guides</h2>
        <p>Deep-dive architectural essays explaining system mechanics, failure modes, and default recommendations.</p>
      </div>
      <span class="pill" id="resultsPill">Showing all references</span>
    </div>

    <div class="featured" id="featureGrid">
      <a class="featureCard reveal" href="{{ '/guides/auth-models/' | relative_url }}" data-title="Authentication models that don't surprise you" data-tags="auth oauth session cookies jwt security csrf">
        <div class="featureTop">
          <span class="tag">Security</span>
          <span class="pill">Guide • 7 min</span>
        </div>
        <h3>Authentication models that don’t surprise you</h3>
        <p>Comparing stateful HttpOnly sessions, JWT bearer tokens, BFF proxies, and OAuth 2.1 defaults that fail safely.</p>
        <div class="meta">
          <span class="kpi">Cookie vs. Token</span>
          <span class="kpi">BFF Pattern</span>
        </div>
      </a>

      <a class="featureCard reveal" href="{{ '/guides/caching-architecture/' | relative_url }}" data-title="Caching is an architecture decision" data-tags="caching cdn invalidation etag stale-while-revalidate performance">
        <div class="featureTop">
          <span class="tag">Performance</span>
          <span class="pill">Guide • 9 min</span>
        </div>
        <h3>Caching is an architecture decision</h3>
        <p>HTTP Cache-Control directives, CDN edge layers, ETags, stale-while-revalidate, and preventing cache stampedes.</p>
        <div class="meta">
          <span class="kpi">Edge &amp; Browser</span>
          <span class="kpi">Invalidation Rules</span>
        </div>
      </a>

      <a class="featureCard reveal" href="{{ '/guides/design-systems-governance/' | relative_url }}" data-title="Design systems as governance, not decoration" data-tags="design system tokens components governance ui versioning">
        <div class="featureTop">
          <span class="tag">UI Engineering</span>
          <span class="pill">Guide • 6 min</span>
        </div>
        <h3>Design systems as governance, not decoration</h3>
        <p>Three-tier token hierarchies, strict component ownership, RFC contribution workflows, and semantic UI versioning.</p>
        <div class="meta">
          <span class="kpi">Tokens as Contracts</span>
          <span class="kpi">Adoption Gates</span>
        </div>
      </a>

      <a class="featureCard reveal" href="{{ '/guides/production-failure-modes/' | relative_url }}" data-title="How web apps fail in production (and why)" data-tags="production failure observability state drift timeouts retries">
        <div class="featureTop">
          <span class="tag">Systems</span>
          <span class="pill">Guide • 8 min</span>
        </div>
        <h3>How web apps fail in production (and why)</h3>
        <p>A taxonomy of real-world outages: unbounded retries, client-server state skew, N+1 waterfalls, and silent auth expiry.</p>
        <div class="meta">
          <span class="kpi">Failure Taxonomy</span>
          <span class="kpi">Mitigations</span>
        </div>
      </a>
    </div>
  </div>
</section>

<section id="patterns">
  <div class="container">
    <div class="sectionHead">
      <div>
        <h2>Patterns library</h2>
        <p>Focused implementation references: what problem a pattern solves, how to implement it, and when it breaks.</p>
      </div>
      <a class="btn" href="#searchArea">Filter patterns {% include icons.html name="chevron" %}</a>
    </div>

    <div class="tiles">
      <a class="tile reveal" href="{{ '/patterns/idempotency-keys/' | relative_url }}" style="--glow: rgba(34,197,94,.42)" data-title="Idempotency keys" data-tags="idempotency retries payments api mutations">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a4),var(--a3))"></span>API pattern</span>
          <span class="pill">Reference</span>
        </div>
        <h3>Idempotency keys</h3>
        <p>Prevent duplicate writes when clients retry timed-out mutations. Essential for payments, bookings, and webhooks.</p>
        <div class="links"><span class="chip">Retries</span><span class="chip">Mutations</span><span class="chip">Safety</span></div>
      </a>

      <a class="tile reveal" href="{{ '/patterns/cursor-vs-offset-pagination/' | relative_url }}" style="--glow: rgba(249,115,22,.40)" data-title="Pagination: cursor vs offset" data-tags="pagination cursor offset api database performance">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a5),var(--a1))"></span>API pattern</span>
          <span class="pill">Reference</span>
        </div>
        <h3>Pagination: cursor vs. offset</h3>
        <p>Why SQL <code>OFFSET</code> degrades linearly and skips rows under concurrent writes, and how keyset cursors solve both.</p>
        <div class="links"><span class="chip">Keyset Cursor</span><span class="chip">Offset</span><span class="chip">SQL</span></div>
      </a>

      <a class="tile reveal" href="{{ '/patterns/performance-budgets/' | relative_url }}" style="--glow: rgba(37,99,235,.40)" data-title="Performance budgets" data-tags="performance budgets lighthouse core web vitals ci">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a1),var(--a3))"></span>Frontend pattern</span>
          <span class="pill">Reference</span>
        </div>
        <h3>Performance budgets</h3>
        <p>Treat bundle size, INP, and LCP as hard engineering constraints enforced automatically in pull-request CI checks.</p>
        <div class="links"><span class="chip">Web Vitals</span><span class="chip">CI Gates</span><span class="chip">Bundles</span></div>
      </a>
    </div>

    <div style="height:18px"></div>

    <div class="strip reveal" id="newsletter">
      <div>
        <strong>Get high-signal architectural updates.</strong>
        <span>One concise dispatch when new guides, role hubs, or reference patterns are published.</span>
      </div>
      <form class="stripForm" data-mock-subscribe>
        <input type="email" required placeholder="you@domain.com" aria-label="Email address">
        <button class="btn primary" type="submit">Subscribe</button>
      </form>
    </div>
  </div>
</section>

<section id="about">
  <div class="container">
    <div class="sectionHead">
      <div>
        <h2>Information architecture</h2>
        <p>Designed as a maintainable knowledge graph rather than an unbounded chronological blog.</p>
      </div>
    </div>

    <div class="tiles">
      <div class="tile reveal" style="--glow: rgba(124,58,237,.35)">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a2),var(--a3))"></span>Topology</span>
          <span class="pill">Jekyll Collections</span>
        </div>
        <h3>Hubs → Guides → Patterns</h3>
        <p>Role hubs define scope and responsibilities, guides explain system trade-offs, and patterns provide concrete implementations.</p>
        <div class="links"><span class="chip">_roles</span><span class="chip">_guides</span><span class="chip">_patterns</span></div>
      </div>

      <div class="tile reveal" style="--glow: rgba(6,182,212,.35)">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a3),var(--a4))"></span>Search</span>
          <span class="pill">Built-in</span>
        </div>
        <h3>Zero-dependency instant index</h3>
        <p>Jekyll compiles <code>/search.json</code> at build time, powering both live homepage filtering and the global <code>/</code> command palette.</p>
        <div class="links"><span class="chip">search.json</span><span class="chip">⌘K / /</span><span class="chip">Static</span></div>
      </div>

      <div class="tile reveal" style="--glow: rgba(34,197,94,.32)">
        <div class="tileTop">
          <span class="badge"><span class="dot" style="background:linear-gradient(135deg,var(--a4),var(--a1))"></span>Domain Routing</span>
          <span class="pill">Multi-Domain</span>
        </div>
        <h3>Built for role-specific domains</h3>
        <p>Each role hub has a canonical permalink ready for direct domain forwarding or microsite deployment without structural rewrites.</p>
        <div class="links"><span class="chip">frontenddeveloper.ca</span><span class="chip">uideveloper.ca</span><span class="chip">apideveloper.ca</span></div>
      </div>
    </div>
  </div>
</section>
