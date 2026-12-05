/* WebApplications.ca Theme JS
   - Theme switcher (light / dark with localStorage)
   - Global search command palette (/ or Cmd/Ctrl+K) backed by /search.json
   - Homepage live card filter + quick filter pills
   - Dynamic Table of Contents on article pages
   - Mobile menu & reveal-on-scroll
*/
(function () {
  const baseurl = document.body.getAttribute('data-baseurl') || '';

  // 1. Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('wa-theme', next);
  });

  // 2. Mobile Menu
  const burger = document.getElementById('burger');
  const mobilePanel = document.getElementById('mobilePanel');
  if (burger && mobilePanel) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobilePanel.style.display = expanded ? 'none' : 'block';
    });
  }

  // 3. Toast Notification
  function toast(message) {
    const t = document.createElement('div');
    t.textContent = message;
    t.style.position = 'fixed';
    t.style.left = '50%';
    t.style.bottom = '22px';
    t.style.transform = 'translateX(-50%)';
    t.style.padding = '10px 16px';
    t.style.borderRadius = '999px';
    t.style.border = '1px solid var(--line-strong)';
    t.style.background = 'var(--surface)';
    t.style.color = 'var(--text)';
    t.style.boxShadow = '0 18px 40px rgba(0,0,0,.22)';
    t.style.zIndex = '999';
    t.style.fontSize = '13px';
    t.style.fontWeight = '500';
    document.body.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transition = 'opacity .35s ease';
    }, 1800);
    setTimeout(() => t.remove(), 2200);
  }
  window.toast = toast;

  // 4. Homepage Live Filter + Quick Filter Pills
  const input = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  const resultsPill = document.getElementById('resultsPill');
  const filterChips = Array.from(document.querySelectorAll('.filterChip'));
  const searchable = () => Array.from(document.querySelectorAll('[data-tags], [data-title]'));

  function setVisible(el, yes) {
    el.style.display = yes ? '' : 'none';
  }

  function runHomeSearch(q) {
    const query = q.trim().toLowerCase();
    const els = searchable();

    if (clearBtn) clearBtn.hidden = !query;
    filterChips.forEach((chip) => {
      chip.classList.toggle('active', chip.getAttribute('data-filter') === query);
    });

    if (!query) {
      els.forEach((el) => setVisible(el, true));
      if (resultsPill) resultsPill.textContent = 'Showing all references';
      return;
    }

    let shown = 0;
    els.forEach((el) => {
      const hay = ((el.getAttribute('data-title') || '') + ' ' + (el.getAttribute('data-tags') || '') + ' ' + el.textContent).toLowerCase();
      const ok = hay.includes(query);
      setVisible(el, ok);
      if (ok) shown++;
    });

    if (resultsPill) {
      resultsPill.textContent = `Filter: “${query}” • ${shown} match${shown === 1 ? '' : 'es'}`;
    }
  }

  input?.addEventListener('input', (e) => runHomeSearch(e.target.value));
  clearBtn?.addEventListener('click', () => {
    if (input) {
      input.value = '';
      runHomeSearch('');
      input.focus();
    }
  });

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const term = chip.getAttribute('data-filter') || '';
      if (!input) return;
      if (input.value.trim().toLowerCase() === term) {
        input.value = '';
        runHomeSearch('');
      } else {
        input.value = term;
        runHomeSearch(term);
      }
    });
  });

  // 5. Global Command Palette Search (/ or Cmd/Ctrl + K)
  const searchModal = document.getElementById('searchModal');
  const openSearchBtn = document.getElementById('openSearchModal');
  const closeSearchBtn = document.getElementById('closeSearchModal');
  const modalInput = document.getElementById('modalSearchInput');
  const modalResults = document.getElementById('modalSearchResults');
  let searchIndex = null;

  async function loadSearchIndex() {
    if (searchIndex) return searchIndex;
    try {
      const res = await fetch(`${baseurl}/search.json`);
      searchIndex = await res.json();
    } catch (err) {
      searchIndex = [];
    }
    return searchIndex;
  }

  function renderModalResults(items, query) {
    if (!modalResults) return;
    if (!items.length) {
      modalResults.innerHTML = `<div class="cmdItem"><div class="cmdItemDesc">No matching references found for “${query}”.</div></div>`;
      return;
    }
    modalResults.innerHTML = items
      .map(
        (item) => `
        <a class="cmdItem" href="${item.url}">
          <div class="cmdItemTop">
            <span class="cmdItemTitle">${item.title}</span>
            <span class="cmdItemBadge">${item.category || item.type}</span>
          </div>
          <div class="cmdItemDesc">${item.summary || ''}</div>
        </a>`
      )
      .join('');
  }

  async function openCommandSearch() {
    if (!searchModal) return;
    searchModal.hidden = false;
    const data = await loadSearchIndex();
    renderModalResults(data, '');
    setTimeout(() => modalInput?.focus(), 30);
  }

  function closeCommandSearch() {
    if (!searchModal) return;
    searchModal.hidden = true;
    if (modalInput) modalInput.value = '';
  }

  openSearchBtn?.addEventListener('click', openCommandSearch);
  closeSearchBtn?.addEventListener('click', closeCommandSearch);
  searchModal?.addEventListener('click', (e) => {
    if (e.target === searchModal) closeCommandSearch();
  });

  modalInput?.addEventListener('input', async (e) => {
    const q = e.target.value.trim().toLowerCase();
    const data = await loadSearchIndex();
    if (!q) {
      renderModalResults(data, '');
      return;
    }
    const filtered = data.filter((item) => {
      const tags = Array.isArray(item.tags) ? item.tags.join(' ') : '';
      const hay = `${item.title} ${item.type} ${item.category} ${item.domain} ${item.summary} ${tags}`.toLowerCase();
      return hay.includes(q);
    });
    renderModalResults(filtered, q);
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable;

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal && !searchModal.hidden) closeCommandSearch();
      else openCommandSearch();
    } else if (!isInput && e.key === '/') {
      e.preventDefault();
      openCommandSearch();
    } else if (e.key === 'Escape' && searchModal && !searchModal.hidden) {
      closeCommandSearch();
    }
  });

  // 6. Dynamic Table of Contents on Article Pages
  const articleContent = document.getElementById('articleContent');
  const tocNav = document.getElementById('tocNav');
  if (articleContent && tocNav) {
    const headings = Array.from(articleContent.querySelectorAll('h2, h3'));
    if (headings.length) {
      tocNav.innerHTML = '';
      headings.forEach((h, idx) => {
        if (!h.id) {
          h.id = h.textContent
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') || `section-${idx}`;
        }
        const a = document.createElement('a');
        a.href = `#${h.id}`;
        a.textContent = h.textContent;
        if (h.tagName === 'H3') a.classList.add('tocSub');
        tocNav.appendChild(a);
      });
    }
  }

  // 7. Reveal on Scroll
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add('in');
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  // 8. Newsletter Subscribe Handler
  document.querySelectorAll('form[data-mock-subscribe]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      toast('Subscribed — you’ll receive new architectural dispatches.');
      f.reset();
    });
  });

  // 9. Footer Year
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
