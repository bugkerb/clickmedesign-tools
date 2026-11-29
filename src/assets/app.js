/**
 * Global Client Helpers: Theme Toggle, Clipboard, Downloads, Toasts & Cmd+K Switcher
 */

let toastTimer = null;

export function showToast(message) {
  let el = document.getElementById('cmd-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'cmd-toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

export async function copyText(text, buttonEl = null, label = 'Copied!') {
  if (!text) {
    showToast('Nothing to copy yet');
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
  if (buttonEl) {
    const orig = buttonEl.textContent;
    buttonEl.textContent = 'Copied ✓';
    setTimeout(() => {
      buttonEl.textContent = orig;
    }, 1500);
  }
  showToast(label);
  return true;
}

export function downloadBlob(filename, data, mime = 'application/octet-stream') {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Downloaded ${filename}`);
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const syncLabel = () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    btn.setAttribute('aria-label', cur === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    btn.innerHTML = cur === 'dark' ? '<span>☀</span> Light' : '<span>☾</span> Dark';
  };
  syncLabel();

  btn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('cmd-tools-theme', next);
    } catch {
      // Ignore storage failures in strict private mode
    }
    syncLabel();
  });
}

function initCommandPalette() {
  const backdrop = document.getElementById('cmd-palette');
  const openBtn = document.getElementById('open-cmd-palette');
  const input = document.getElementById('cmd-search-input');
  const listEl = document.getElementById('cmd-results');
  if (!backdrop || !input || !listEl) return;

  const toolsData = Array.isArray(window.__CMD_TOOLS__) ? window.__CMD_TOOLS__ : [];

  const render = (query = '') => {
    const q = query.trim().toLowerCase();
    const matches = toolsData.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.keywords.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      listEl.innerHTML = `<div style="padding:14px;color:var(--muted);font-size:0.86rem;">No matching tools for "${escapeHtml(query)}"</div>`;
      return;
    }
    listEl.innerHTML = matches
      .map(
        (t) =>
          `<a class="cmd-item" href="/tools/${t.slug}/"><strong>${escapeHtml(t.shortName)}</strong><span>${escapeHtml(t.category)}</span></a>`
      )
      .join('');
  };

  const open = () => {
    backdrop.classList.add('open');
    input.value = '';
    render('');
    setTimeout(() => input.focus(), 10);
  };

  const close = () => backdrop.classList.remove('open');

  openBtn?.addEventListener('click', open);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  input.addEventListener('input', () => render(input.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) close();
      else open();
    } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      close();
    }
  });
}

function initHomeFilter() {
  const searchInput = document.getElementById('hub-search');
  const tabs = document.querySelectorAll('[data-cat-filter]');
  const cards = document.querySelectorAll('[data-tool-card]');
  const emptyState = document.getElementById('hub-empty');
  if (!cards.length) return;

  let activeCat = 'all';

  const applyFilter = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const cat = card.getAttribute('data-cat') || '';
      const hay = (card.getAttribute('data-search') || '').toLowerCase();
      const catMatch = activeCat === 'all' || cat === activeCat;
      const qMatch = !q || hay.includes(q);
      const show = catMatch && qMatch;
      card.style.display = show ? 'flex' : 'none';
      if (show) visible += 1;
    });
    if (emptyState) emptyState.style.display = visible === 0 ? 'block' : 'none';
  };

  searchInput?.addEventListener('input', applyFilter);
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-cat-filter') || 'all';
      applyFilter();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initCommandPalette();
  initHomeFilter();
});
